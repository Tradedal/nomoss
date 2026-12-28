# Changelog

## [0.0.18](https://github.com/Tradedal/nomoss/compare/v0.0.17...v0.0.18) (2026-12-28)


### Features

* **aws:** generate declarations for the full regional resource catalog ([810c7df](https://github.com/Tradedal/nomoss/commit/810c7dfd6714a3bc3c2ef6900006ac1e8ee7cc4b))
* **aws:** manage scalable targets, schedules and scaling policies ([295e464](https://github.com/Tradedal/nomoss/commit/295e464426184da1c0c142e8e3efc27f07c91b47))
* **clearstreet:** call the Trading API and stream option quotes with Effect ([2b62e9e](https://github.com/Tradedal/nomoss/commit/2b62e9ef95e3ad54785400c589f4c8ee9336af54))
* **graphql:** generate typed Effect clients from schemas and introspection results ([0f4427f](https://github.com/Tradedal/nomoss/commit/0f4427fb8b09b000e5817a7739d442b2fde991d6))
* release Nomoss 0.0.18 with AppSync, GraphQL and Clear Street ([6584d5f](https://github.com/Tradedal/nomoss/commit/6584d5f4dbdd1879ec7677072ca27f41af62ca54))
* release Nomoss 0.0.18 with AppSync, GraphQL and Clear Street ([6584d5f](https://github.com/Tradedal/nomoss/commit/6584d5f4dbdd1879ec7677072ca27f41af62ca54))


### Bug Fixes

* **release:** allow AWS account IDs in public resource examples ([0081747](https://github.com/Tradedal/nomoss/commit/0081747dab8b6d37afd2dd8248ae2877ca0405c2))

## 0.0.18 (unreleased)

### AppSync and GraphQL

Nomoss now deploys AppSync GraphQL APIs with their schemas, data sources and resolvers. Applications can use the same schema to generate a typed Effect client and pass the deployed API URL directly to that client.

Resolvers can use the caller's Cognito identity to control access to individual records. For example, a reviewer can read another author's note while only the author can edit it.

Stacks can also combine several GraphQL APIs into a merged API and publish events to subscribers through AppSync Events.

### Stack deployments

Nomoss now checks whether a change inside an array requires resource replacement. For example, changing the version of a Systems Manager Quick Setup definition replaces the configuration manager. Changing a parameter updates it in place.

### AWS provider

- Stacks can launch EC2 instances with persistent EBS volumes. Changing the device name replaces the attachment and keeps the instance and volume intact.
- Stacks can assign a custom network ACL to a subnet and manage inbound and outbound rules separately. Removing the association restores the subnet's default ACL.
- Stacks can configure EFS replication. The destination file system remains available after replication ends.
- Application Auto Scaling can adjust capacity on a schedule or in response to demand. Nomoss reports a conflict if a schedule or policy outside the stack still depends on a target you want to remove.
- Stacks can archive events from a custom EventBridge bus and schedule deliveries to a target. Kinesis consumers keep their registrations when you change stream retention.
- CloudWatch can send selected metrics through Firehose to S3. Stacks can also configure anomaly detection and save Logs Insights queries.
- Stacks can configure RDS proxy connection pools and register databases. Removing the registrations preserves the proxy's default target group.
- Athena workgroups now support saved queries and prepared statements. Changing the SQL replaces a saved query and updates a prepared statement in place.

### AWS SDK

Set `retryMode` to `"adaptive"` to slow requests from a client when AWS throttles it. Other clients continue at their own rates. Standard retries remain the default.

- Kinesis shard subscriptions now use the account in the consumer ARN. The Node.js transport verifies HTTP/2 before it sends the signed request.
- Fixed a decoding error when AppSync returns an empty tag map for an Event API, channel namespace or custom domain.
- The CloudWatch Logs client can now retrieve subsequent pages of account policies and saved query definitions.

### Clear Street SDK

The new `@nomoss/clearstreet-sdk` lets Effect applications submit orders and stream option quotes through the Clear Street Trading API. Applications can compare contracts across expiration dates using the bid, ask and multiplier for each contract.

## [0.0.17](https://github.com/Tradedal/nomoss/compare/v0.0.16...v0.0.17) (2026-12-26)

### dxFeed SDK

The new `@nomoss/dxfeed-sdk` delivers real-time and historical market data to Effect applications in Node.js and browsers. It supports quotes, trades, candles, option Greeks and market depth over dxLink.

Applications can request snapshots and run multiple live subscriptions over one authenticated WebSocket. The SDK automatically reconnects and restores active subscriptions after a connection loss.

### Stack deployments

Nomoss now deploys dependent AWS stacks in one command. It deploys each shared prerequisite once and uses its saved outputs to plan dependent stacks. Stacks deployed independently can also read outputs from a previous deployment.

The CLI now distinguishes required replacements from changes that may qualify for an in-place update once all input values are known.

### Stripe

The Stripe provider now adopts existing products, prices, billing portal configurations and webhooks by ID. Adoption preserves the original Stripe IDs and requires no changes to existing subscriptions or webhook signing secrets.

### AWS provider

- The AWS provider now manages CloudWatch Logs delivery sources, destinations and deliveries. Stacks can route logs from supported AWS resources to an archive.
- Stacks can create Athena workgroups, configure query settings and enable or disable workgroups. If configuration fails after creation, the next deployment resumes with the existing workgroup.
- Fixed the "no prepared artifact" error when a dependent stack deploys updated Lambda code from a local directory.
- CloudFront distribution updates now tolerate changes in the order of aliases and origins while preserving cache behavior priority. Cache and origin request policies no longer send empty lists for unspecified settings.

### AWS SDK

- Fixed a decoding error when CloudFront returns an empty `ContentSecurityPolicy` element in a response headers policy.
- Fixed a decoding error when AWS returns `{}` for a successful operation that declares no response content.

## [0.0.16](https://github.com/Tradedal/nomoss/compare/v0.0.15...v0.0.16) (2026-12-23)

Nomoss 0.0.16 updates all three SDKs from the API specifications available on December 23, 2026.

The AWS SDK adds 22 clients and 1,340 operations. It now covers 455 services, up from 435.

**Breaking changes:** The AWS SDK removes the Proton and Lookout for Equipment clients, 20 Network Firewall proxy operations and two Glue methods. [Check the affected imports and methods before you upgrade](https://github.com/Tradedal/nomoss/releases/tag/aws-sdk-v0.0.16).

The [Stripe SDK](https://github.com/Tradedal/nomoss/releases/tag/stripe-sdk-v0.0.15) adds 32 operations in API version `2026-12-16.endive`, including support for staged deployments to Terminal readers. The [Stripe provider](https://github.com/Tradedal/nomoss/releases/tag/stripe-provider-v0.0.15) can configure webhooks for deployment results.

The [Tastytrade SDK](https://github.com/Tradedal/nomoss/releases/tag/tastytrade-sdk-v0.0.15) incorporates five updated specifications covering account status, market sessions, orders, risk parameters and transactions.

## [0.0.15](https://github.com/Tradedal/nomoss/compare/v0.0.14...v0.0.15) (2026-12-23)

### Features

Run the queue, workflow, Items API and Stripe examples through shared CLI commands. Nomoss also supports a local file provider.

### Documentation

Reorganized framework documentation, with separate stack and CLI guides, provider and SDK references, design documentation and benchmarks.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/v0.0.13...v0.0.14) (2026-12-16)

### Core

Faster dependency traversal during teardown and nested credential protection.

### Documentation

Updated coverage tables and HTTPS deployment demo.

## [0.0.13](https://github.com/Tradedal/nomoss/compare/v0.0.12...v0.0.13) (2026-12-15)

### Lambda

Deploy local ZIPs, publish versions, and move an alias between releases without changing its invocation address. Stacks can also manage function URLs, layer grants, queue triggers, code signing, web functions, and MicroVMs.

### CloudFront

Publish functions and attach them to distributions in one stack. Manage tenant routing, private origins, cache policies, and field-level encryption. A single update can remove a signing key from its group and retire it.

### Upgrading

Local Lambda ZIPs require AWS bootstrap v2. Run `update` on the existing bootstrap stack with its original state store, then set `bootstrap: "assets"` in `withAwsStackCommands`. Existing S3 ZIPs and container images still work with v1.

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
