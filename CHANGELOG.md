# Changelog

## [0.0.12](https://github.com/Tradedal/nomoss/compare/v0.0.11...v0.0.12) (2026-12-12)


### Features

* **aws:** acquire Route 53 domains and adopt delegated zones ([a913590](https://github.com/Tradedal/nomoss/commit/a913590d5d16458affef017ab430f0b8b64562de))
* **aws:** adopt SQS queues, SNS topics and ECR repositories by ARN ([94660a6](https://github.com/Tradedal/nomoss/commit/94660a6416075e39a1de9b409931951e4922e742))
* **aws:** declare Internet Monitor monitors from the Registry schema ([94aa5ff](https://github.com/Tradedal/nomoss/commit/94aa5ffd991558a1f40b36ac394a7aabfee5c34b))
* **aws:** manage all 17 declared API Gateway V2 resource types ([a71f235](https://github.com/Tradedal/nomoss/commit/a71f235d7f3584fdf210938e340bf99923cb3140))
* **aws:** manage Amplify apps, branches, domains, environments, webhooks, jobs and deployments ([09f7ed0](https://github.com/Tradedal/nomoss/commit/09f7ed07ca1bdd99ebd13e1d9d4f16f6cc57c0d0))
* **aws:** manage inline IAM policies on roles, users and groups ([993e0ac](https://github.com/Tradedal/nomoss/commit/993e0acfcaf9f9ebda64c2300b3ea2ded80b3a37))
* **aws:** manage private ECR repositories and image tag mutability ([d230494](https://github.com/Tradedal/nomoss/commit/d230494854ef7ba0907825ef3d0c6f897c6274b1))
* **aws:** support 435 service clients and buffered Smithy RPC v2 CBOR ([258bd99](https://github.com/Tradedal/nomoss/commit/258bd998c1b3ba113cc2f5ade2faf96e717378f5))
* **aws:** use shared declarations for typed stack resources ([e5483d0](https://github.com/Tradedal/nomoss/commit/e5483d09328f103af81121ec15ae3f994c8128be))
* **core:** let resource declarations serve as references to their outputs ([9f30d6f](https://github.com/Tradedal/nomoss/commit/9f30d6f9c87be9ed0d18810d8dc20bf03ba210bc))
* **packages:** separate SDK clients from stack providers ([e946ee5](https://github.com/Tradedal/nomoss/commit/e946ee59466f0e15f6cc76e285aaab683b82ee5c))
* **stripe:** expose typed output references through shared resource declarations ([57993cd](https://github.com/Tradedal/nomoss/commit/57993cdafa48278a84ec2ee981b1652fc1a5d268))


### Bug Fixes

* **aws:** load Route 53 registration transport from the SDK core package ([51b7689](https://github.com/Tradedal/nomoss/commit/51b768921b1964c745c5d9a9001f0ca8d4c0b1df))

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
