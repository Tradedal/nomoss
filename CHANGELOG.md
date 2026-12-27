# Changelog

## 0.0.18 (unreleased)

### AWS provider

Nomoss now manages 206 AWS resource types, up from 155 in 0.0.17. The provider generates TypeScript declarations for all 1,623 resource types in the pinned CloudFormation catalog for `us-east-1`. Nomoss can deploy 192 of those types and 14 additional types defined through AWS SDK requests.

- Stacks can deploy AppSync GraphQL APIs, merge source APIs and configure AppSync Events channels. Nomoss waits for schema compilation before it attaches resolvers. Applications can use Cognito identities and group membership to [control access to individual records](examples/appsync-notes/README.md).
- Stacks can launch EC2 instances, publish launch template versions and attach persistent EBS volumes. Changing an attachment's device name preserves both the instance and the volume. Removing a subnet's custom network ACL association restores the default ACL.
- Stacks can create EFS file systems with mount targets and access points. When replication ends, EFS retains the destination file system.
- Application Auto Scaling now supports capacity limits, scheduled actions and scaling policies. Systems Manager can run maintenance tasks against registered targets.
- Stacks can archive EventBridge events, schedule deliveries and register Kinesis stream consumers. CloudWatch can detect anomalies and deliver selected metrics to S3 through Firehose. Stacks can also save Logs Insights queries and manage account policies.
- Stacks can configure RDS parameter groups and proxy connections, grant access through S3 access points and manage Athena queries. Changing the SQL replaces a saved query and updates a prepared statement in place.

The Items API example now uses the account and region from your AWS configuration. Replace `ITEMS_ZONE_ID` with the public hosted zone name in `ITEMS_ZONE_NAME` and remove `ITEMS_ACCOUNT`.

### GraphQL clients

The new [GraphQL generator](examples/graphql/README.md) creates typed queries, mutations and subscriptions for Effect applications from a schema or an introspection result.

### Deployment plans

Nomoss now detects changes to fields that require replacement inside an array. For example, changing a Systems Manager Quick Setup definition's version replaces the configuration manager. Changing a parameter updates it in place.

### AWS SDK

Set `retryMode` to `"adaptive"` to slow down a client after AWS throttles its requests. Successful requests gradually restore that client's rate. Other clients keep their own rates. Standard retries remain the default.

Kinesis shard subscriptions now use the account in the consumer ARN. The Node.js transport verifies HTTP/2 before it sends the signed request. The AppSync client now accepts empty tag maps on Event APIs, channel namespaces and custom domains.

### Clear Street SDK

The new `@nomoss/clearstreet-sdk` lets Effect applications submit orders and read market data through the Clear Street Trading API. Use `streamOptionQuotes` to compare prices across expirations with the multiplier for each contract.

### Tastytrade SDK

The SDK now joins wrapped lines in order descriptions while preserving the spaces in option symbols.

## [0.0.18-dev](https://github.com/Tradedal/nomoss/compare/nomoss-v0.0.15-dev...nomoss-v0.0.18-dev) (2026-12-27)

The CLI can deploy dependent stacks in one command. It deploys each shared prerequisite once and reads its saved outputs before it plans the next stack. A preview distinguishes required replacements from changes that depend on unresolved inputs.

## 0.0.16 (unreleased)

### Breaking changes in the AWS SDK

Before you upgrade `@nomoss/aws-sdk`, check your imports and calls against the 158 operations that AWS removed from its service models:

- The SDK no longer exports `@nomoss/aws-sdk/proton` (87 operations) or `@nomoss/aws-sdk/lookoutequipment` (49 operations).
- Network Firewall no longer exposes 20 operations for proxies, proxy configurations and proxy rules.
- Glue no longer exposes `putAssetType` or `deleteAssetType`.

### AWS

The SDK adds 22 service clients and updates 200 existing clients. The 1,340 new operations include 83 for Amplify Gen 3, 58 for EC2, 50 for Continuum, 48 for App Monetization, 46 for API Portal and 45 for SageMaker.

The S3 Tables client now supports `PutRows`. It reads the account ID from the table ARN and sends the required checksum with each request. The S3 client now signs regional Outposts requests with SigV4a.

The SDK covers 455 of the 457 services in the December 23 AWS catalog. Assurance and Context require CBOR event streams, which the SDK does not yet support.

### Stripe

The Stripe SDK and provider now target `2026-12-16.endive`, up from `2026-10-28.endive`. Applications can now manage Terminal deployment plans and device assets, reverse an account rejection through the v2 API and request account evaluations.

Stripe added 34 operations across 26 new API paths. The SDK adds 32 operations and removes none. The two new account signal operations are absent from the SDK.

### Tastytrade

The Orders specification clarifies when Tastytrade corrects a closing order to an opening order. For example, if there is no position to close, Tastytrade normally routes a sell-to-close order as sell-to-open. Set `strict-position-effect-validation` to `true` to reject the order instead. The default remains `false`.

| Specification | Previous version | New version |
| --- | --- | --- |
| Account Status | 7.8.5 | 7.9.0 |
| Market Sessions | 2.3.0 | 2.5.0 |
| Orders | 0.0.1 | 0.0.1 (documentation only) |
| Risk Parameters | 3.72.1 | 3.74.2 |
| Transactions | 11.9.0 | 11.9.1 |

<details>
<summary>SDK coverage and source snapshots through December 23, 2026</summary>

| Source | Previous snapshot | Previous coverage | December 23 coverage |
| --- | --- | --- | --- |
| AWS service models | October 30, 2026 | 435 clients, 19,463 operations | 455 clients, 20,645 operations |
| Stripe OpenAPI | October 29, 2026 | 501 paths, 703 operations | 527 paths, 737 operations |
| Nomoss Stripe SDK | October 29, 2026 | 499 operations | 531 operations |
| Tastytrade OpenAPI | December 1, 2026 | 16 public specifications | 16 public specifications, 5 updated |

The Tastytrade dates refer to the snapshots Nomoss compared. The SDK refresh changed 1,298 files across all three providers, with about 682,000 lines added and 528,000 removed. Most of those lines belong to generated code.

</details>

## [0.0.15-dev](https://github.com/Tradedal/nomoss/compare/nomoss-v0.0.14-dev...nomoss-v0.0.15-dev) (2026-12-17)


### Features

* **aws:** manage IAM, messaging, monitoring, and DNS resources ([ebd14c5](https://github.com/Tradedal/nomoss/commit/ebd14c541a546810d4cf5aeb44371923543c2fb1))
* **aws:** manage listeners, ECS workloads, RDS databases and DynamoDB global tables ([0b23129](https://github.com/Tradedal/nomoss/commit/0b231298740919bf25cd715e31c29243ab9621c5))

## [0.0.14-dev](https://github.com/Tradedal/nomoss/compare/v0.0.13...nomoss-v0.0.14-dev) (2026-12-15)

### Bug Fixes

When you remove several resources together, Nomoss now walks their dependencies once. Plans that remove nothing skip this step.

## [0.0.13-dev](https://github.com/Tradedal/nomoss/compare/v0.0.12...v0.0.13-dev) (2026-12-14)

### Features

- Stacks can create, change, and remove Lambda Function URLs. Teardown preserves URLs recreated outside the stack.
- The AWS provider can publish Lambda ZIPs to S3. The archive can preserve relative symbolic links within the package.
- The CLI supplies confirmed stack outputs after create and update. An update with no resource changes can retry a failed output write.

### Fixes

- A resumed Lambda deployment verifies the full invocation grant before it accepts the grant as applied.

### Documentation

- The AWS SDK README and benchmark report include updated bundle sizes and request latency.

## [0.0.12](https://github.com/Tradedal/nomoss/compare/v0.0.11...v0.0.12) (2026-12-12)

### Choosing a package

Nomoss now publishes API clients separately from stack providers. For example, an application that reads a product catalog can import `@nomoss/stripe-sdk/products` and use its existing Effect HTTP client. A team that manages the catalog in a stack installs `nomoss` and `@nomoss/stripe-provider`. The provider uses the same SDK and tracks which product each declaration manages.

**Package names and imports have changed.** The stack engine keeps the name `nomoss`. For AWS stacks, install `@nomoss/aws-provider` alongside it. Direct AWS calls use `@nomoss/aws-sdk`, and brokerage applications use `@nomoss/tastytrade-sdk`.

### AWS service clients

The AWS SDK now covers 435 services in one package. Applications that supply credentials can use Fetch without installing the Node transport. Local profile discovery is available through `@nomoss/aws-credentials`, independently of the native HTTP support in `@nomoss/aws-http-node`.

### Working with stack resources

A resource declaration can now stand in for its output when another resource needs that value. For example, a billing stack can pass a product directly to a price declaration. Nomoss resolves the product ID when it creates the price.

Existing SQS queues, SNS topics and private ECR repositories can join a stack by ARN. Adoption gives the stack control over removal. To keep a queue or repository after teardown, apply `retainOnDelete: true` before removing it from the stack. Stacks can also manage image tag mutability on private repositories and inline IAM policies on roles, users and groups.

API Gateway V2 management now covers all 17 declared resource types. Amplify stacks can manage an application and its branches through deployment, including custom domains and webhooks.

### Route 53 domains

Domain purchases require explicit authorization outside the stack. After registration, Nomoss can find the public hosted zone by matching its name servers to the registrar's delegation. The stack can adopt that zone and use its ID for DNS records. Removing the stack preserves the registration and the adopted zone. Records declared separately follow their own removal policies.

## [0.0.11](https://github.com/Tradedal/nomoss/compare/v0.0.10...v0.0.11) (2026-12-11)


### Features

* **aws:** ship standalone clients and native networking resources ([0759fe1](https://github.com/Tradedal/nomoss/commit/0759fe17bd480faf0f1fd09d0b468273ce4af2d8))

## [0.0.10](https://github.com/Tradedal/nomoss/compare/v0.0.9...v0.0.10) (2026-12-07)


### Features

* **aws:** bootstrap stack targets and select roles automatically ([c61cf45](https://github.com/Tradedal/nomoss/commit/c61cf453b3c84c4824756c51c6ec4b110300bdb4))
* **aws:** manage cross-account resource shares through RAM ([2494373](https://github.com/Tradedal/nomoss/commit/24943738ef7b57243284cfed2fd96305ef5ca0eb))
* **aws:** manage Systems Manager parameters in native stacks ([2cf8212](https://github.com/Tradedal/nomoss/commit/2cf82122758c8ced0de63baf2132741b10ada6a0))
* **aws:** run native resource policies as Effect services ([9827aaf](https://github.com/Tradedal/nomoss/commit/9827aafa7580da71d24ae3b7dbb35569d8a06b75))
* **core:** support adopting existing resources into stacks ([101d1a1](https://github.com/Tradedal/nomoss/commit/101d1a18be3d5602c7a339793ef9f04f95f25d56))
* **route53:** manage public hosted zones and DNS records ([d025608](https://github.com/Tradedal/nomoss/commit/d0256083722f7a88f684b3fb048e63a6b4e362c4))


### Bug Fixes

* **aws:** include bootstrap modules in the published provider ([aa2b387](https://github.com/Tradedal/nomoss/commit/aa2b387ce1c9cff8e4dab8a4f2f99026fddb48d5))
* **aws:** resolve shared profile credentials before assuming roles ([37ae759](https://github.com/Tradedal/nomoss/commit/37ae7592bd661e09632db9e65acb82dbc7e763a2))
* **core:** preserve stack state after interrupted changes ([ba9e0cf](https://github.com/Tradedal/nomoss/commit/ba9e0cfbde8beb13bae4d1e8afcc48c6b280b1cd))
* **release:** verify archives before creating releases ([58a9232](https://github.com/Tradedal/nomoss/commit/58a92325dd24572c5304f58489398418ce2db895))
* **stripe:** recover interrupted creates and confirm resource changes ([fbf9474](https://github.com/Tradedal/nomoss/commit/fbf94749df0285b981adbbcca02f9a3cc82dd7e9))

## [0.0.9](https://github.com/Tradedal/nomoss/compare/v0.0.8...v0.0.9) (2026-12-02)


### Features

* **packages:** publish AWS, Stripe, and Tastytrade separately ([fc432e5](https://github.com/Tradedal/nomoss/commit/fc432e51b5ae44aee615c1a64f16078cd96fbba9))

## [0.0.8](https://github.com/Tradedal/nomoss/compare/v0.0.7...v0.0.8) (2026-12-02)


### Features

* **aws:** add a stack for live credential verification ([3abf78d](https://github.com/Tradedal/nomoss/commit/3abf78d66cae7e5bc419013c4bcbfe9361f5b54d))
* **aws:** announce S3 Express sessions and CloudFront fixes ([144599b](https://github.com/Tradedal/nomoss/commit/144599bc32abd9a86c84a8f2d606cf200b132026))
* **aws:** expose S3 Bucket Metadata V2 outputs ([b9ebe45](https://github.com/Tradedal/nomoss/commit/b9ebe458723daebff9fadeffe61c788800e11f5b))
* **aws:** expose S3 Tables clients and table bucket declarations ([f6a0724](https://github.com/Tradedal/nomoss/commit/f6a0724b993a274bc55377d076aa9487e5fb3c56))
* **aws:** merge local credential support ([84d2e3d](https://github.com/Tradedal/nomoss/commit/84d2e3d3fa7775f2c19ead4d1fdbb016c048efaa))
* **aws:** merge Route 53 SDK coverage into dev ([e365738](https://github.com/Tradedal/nomoss/commit/e365738aca73d02860904d52934220cebfaab346))
* **aws:** merge SDK workload credential support ([fdb1ab4](https://github.com/Tradedal/nomoss/commit/fdb1ab42a0641895e608a718cb4e057ac9720c5f))
* **aws:** merge shared role credential support ([b173dfd](https://github.com/Tradedal/nomoss/commit/b173dfdad8920b04b6748e16fdf60b0ea1c37507))
* **aws:** resolve shared role credentials ([448271a](https://github.com/Tradedal/nomoss/commit/448271ad25cf73a27a9f7c2b9a7dc6535ae54f3f))
* **aws:** support local credential profiles and renewal ([1d2ec8e](https://github.com/Tradedal/nomoss/commit/1d2ec8e231312a9eb78ee45cd97e8399634afb02))
* **aws:** support web identity and workload credentials ([28a8272](https://github.com/Tradedal/nomoss/commit/28a8272dfb5e74e7b7389685b0a99e507960d622))
* **aws:** verify Route 53 SDK operations and publish DNS clients ([86109fd](https://github.com/Tradedal/nomoss/commit/86109fd279abc2181e64b9a607868edef4de3113))
* **tastytrade:** generate the public HTTP SDK ([fe10f62](https://github.com/Tradedal/nomoss/commit/fe10f629d228bf6423c5f6700a28af062e73ba62))
* **tastytrade:** merge the generated HTTP SDK ([c9caf13](https://github.com/Tradedal/nomoss/commit/c9caf13fed54b3d4dd09cebf01938f0a963b5822))


### Bug Fixes

* **aws:** accept prefixed Route 53 hosted zone IDs ([4a3ad99](https://github.com/Tradedal/nomoss/commit/4a3ad99ce355953b0a3d12f8557765df11368b21))
* **aws:** reconcile S3 bucket access and delivery settings ([d07eb1b](https://github.com/Tradedal/nomoss/commit/d07eb1bb7f17ea3355e4eff97d0ddd596870b065))
* **packaging:** keep build tools out of the npm install ([44b5ab5](https://github.com/Tradedal/nomoss/commit/44b5ab5730cde1126a8c893d4eeac7cd1dd32adc))
* **packaging:** share Effect and remove the Redis runtime declaration ([77df636](https://github.com/Tradedal/nomoss/commit/77df636188a9afd369336170bddb07aaa144bfeb))

## [0.0.7](https://github.com/Tradedal/nomoss/compare/v0.0.6...v0.0.7) (2026-12-01)


### Features

* **aws:** add Kinesis client with HTTP/2 event streaming ([4ef001b](https://github.com/Tradedal/nomoss/commit/4ef001b7a021d04852881e6b6fa2dcd5ca260345))
* **aws:** add Kinesis streaming and update package READMEs ([2cb78f9](https://github.com/Tradedal/nomoss/commit/2cb78f91bfaa5b624d52774196b6b457cf251db2))

## [0.0.6](https://github.com/Tradedal/nomoss/compare/v0.0.5...v0.0.6) (2026-12-01)


### Features

* **aws:** consolidate clients into @nomoss/aws ([e772fb0](https://github.com/Tradedal/nomoss/commit/e772fb0643370e00a005c88da52f06d8fd8bf83d))
* **aws:** honor custom URL flags and generate two service clients ([27859ec](https://github.com/Tradedal/nomoss/commit/27859ec5944c23a32beeeb8468d426d544f77ecf))
* **aws:** route S3 access point and Outposts ARNs ([967a5a6](https://github.com/Tradedal/nomoss/commit/967a5a627a94278189bc5e264f7c95b4d64b2ba0))


### Bug Fixes

* **aws:** derive REST JSON null handling with Effect ([d87b9a1](https://github.com/Tradedal/nomoss/commit/d87b9a1e560ed8a78877d2c9b4460a45174cb080))
* **aws:** refresh Projen metadata for SDK workspace ([e1d3bac](https://github.com/Tradedal/nomoss/commit/e1d3bac31f8b3c967804c3753c395cd26ad370fe))
* **ci:** keep Projen's Biome configuration stable ([7ca4225](https://github.com/Tradedal/nomoss/commit/7ca422542a3308225f235659716fcca541a96bc6))

## [0.0.5](https://github.com/Tradedal/nomoss/compare/v0.0.3...v0.0.5) (2026-11-28)


### Features

* **aws:** package native clients and verify IAM lifecycles ([#21](https://github.com/Tradedal/nomoss/issues/21)) ([2833ab2](https://github.com/Tradedal/nomoss/commit/2833ab29ca744a2aa67d7e507bb6eb64265b09e0))

## [0.0.3](https://github.com/Tradedal/nomoss/compare/v0.0.2...v0.0.3) (2026-11-25)


### Features

* prepare Nomoss experimental release ([7bc2186](https://github.com/Tradedal/nomoss/commit/7bc21868cd1f72166aff12cb33adeb52ffee1aa4))
* separate application stack composition ([4841c7d](https://github.com/Tradedal/nomoss/commit/4841c7d3caed064867b36ab8a44c822ebd76d37e))
* separate application stack composition ([aae61c4](https://github.com/Tradedal/nomoss/commit/aae61c4797f5e3652c0006d3fd575a49c3325fa8))


### Bug Fixes

* validate source correction paths through one lookup ([d44d90e](https://github.com/Tradedal/nomoss/commit/d44d90ee470ddb5578a236782be813532d488965))

## [0.0.2](https://github.com/Tradedal/nomoss/compare/v0.0.1...v0.0.2) (2026-07-18)


### Highlights

* Initial public Nomoss package release, with the `nomoss` executable and GitHub Actions trusted npm publishing.
* Effect-native planning, AWS resource reconciliation, and Stripe resource declarations use explicit provider operations and immutable collections.

### Compatibility

* No public API or resource-behavior changes.
