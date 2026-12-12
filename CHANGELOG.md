# Changelog

## [0.0.12-dev.7](https://github.com/Tradedal/nomoss/compare/v0.0.12-dev.6...v0.0.12-dev.7) (2026-12-12)


### Features

* **aws:** acquire Route 53 domains and adopt delegated zones ([31812f9](https://github.com/Tradedal/nomoss/commit/31812f90cebf1920a5c21688143eba38a16edd45))

## [0.0.12-dev.6](https://github.com/Tradedal/nomoss/compare/v0.0.12-dev.5...v0.0.12-dev.6) (2026-12-12)


### Features

* **aws:** adopt SQS queues, SNS topics and ECR repositories by ARN ([88765ca](https://github.com/Tradedal/nomoss/commit/88765caa74fed6efb2d7a7577eca67d0b182e3ad))
* **aws:** declare Internet Monitor monitors from the Registry schema ([953cff0](https://github.com/Tradedal/nomoss/commit/953cff07347e3cc31fca83dbea739bf778e503ba))
* **aws:** manage Amplify apps, branches, domains, environments, webhooks, jobs and deployments ([b5fd86d](https://github.com/Tradedal/nomoss/commit/b5fd86dc33d83f8cb9a4b84aa1fed0c0882a8412))
* **aws:** manage inline IAM policies on roles, users and groups ([409e135](https://github.com/Tradedal/nomoss/commit/409e1350def926f7053634fb05ce87250904bf81))
* **aws:** manage private ECR repositories and image tag mutability ([2699be9](https://github.com/Tradedal/nomoss/commit/2699be9c5a169dbc433a6a9b0bb00775646df4c9))
* **aws:** use shared declarations for typed stack resources ([852818c](https://github.com/Tradedal/nomoss/commit/852818c0dbc2a42597c70abd3ef043e867dbdb7f))
* **core:** let resource declarations serve as references to their outputs ([53a5b9c](https://github.com/Tradedal/nomoss/commit/53a5b9c91691d8a0c95e840f67b3b0565f7aa1a9))
* **stripe:** expose typed output references through shared resource declarations ([5916c8e](https://github.com/Tradedal/nomoss/commit/5916c8e1c7ccb10680d218c98b4ede8837b66c6a))

## [0.0.12-dev.5](https://github.com/Tradedal/nomoss/compare/v0.0.12-dev.4...v0.0.12-dev.5) (2026-12-12)


### Features

* **aws:** complete API Gateway V2 stack management ([b646ef3](https://github.com/Tradedal/nomoss/commit/b646ef36dff8cc11b952206565bfbc633487347f))
* **aws:** manage all declared API Gateway V2 resource types ([b646ef3](https://github.com/Tradedal/nomoss/commit/b646ef36dff8cc11b952206565bfbc633487347f))
* **aws:** manage all declared API Gateway V2 resource types ([ea28b06](https://github.com/Tradedal/nomoss/commit/ea28b06586b7e0e9af24ef5923c54ea14ec43dcc))

## [0.0.12-dev.4](https://github.com/Tradedal/nomoss/compare/v0.0.12-dev.3...v0.0.12-dev.4) (2026-12-12)


### Bug Fixes

* **aws:** build the full SDK preview in smaller TypeScript projects ([9631f28](https://github.com/Tradedal/nomoss/commit/9631f2862d8688d80381adb42ec8e18567a3dc18))
* **aws:** package the full SDK in smaller TypeScript projects ([375c5e1](https://github.com/Tradedal/nomoss/commit/375c5e1f67051b2f5016b5c5d39db4084a7f023c))

## [0.0.12-dev.3](https://github.com/Tradedal/nomoss/compare/v0.0.12-dev.2...v0.0.12-dev.3) (2026-12-12)


### Miscellaneous Chores

* **release:** prepare the 0.0.12-dev.3 preview ([3405769](https://github.com/Tradedal/nomoss/commit/340576948d2f30d34af1bb7f5a9718868811930b))

## [0.0.12-dev.2](https://github.com/Tradedal/nomoss/compare/v0.0.12-dev.1...v0.0.12-dev.2) (2026-12-12)


### Bug Fixes

* **aws:** clear lint errors in the full SDK preview ([f14bbe3](https://github.com/Tradedal/nomoss/commit/f14bbe3f7af56b7bb0dbfbab30b19988550c53db))

## [0.0.12-dev.1](https://github.com/Tradedal/nomoss/compare/v0.0.12-dev...v0.0.12-dev.1) (2026-12-12)


### Features

* **aws:** add 105 clients and check generated batches once ([dd73dcb](https://github.com/Tradedal/nomoss/commit/dd73dcbd28303c9ef2dc46c4df99347400f9f61c))
* **aws:** add 108 service clients and batch their validation ([eda384d](https://github.com/Tradedal/nomoss/commit/eda384d969138ebd2ff117c47e024a9eb2721c82))
* **aws:** add 42 service clients ([64eb3da](https://github.com/Tradedal/nomoss/commit/64eb3da0fcc2f5997421a013a9ecff5a19267b3e))
* **aws:** add the remaining 119 clients and buffered Smithy RPC v2 CBOR ([47bc331](https://github.com/Tradedal/nomoss/commit/47bc33192f474cfd908f4559354fa5c51ccc33a2))


### Bug Fixes

* **aws:** generate complete SDK clients for six services ([90a2152](https://github.com/Tradedal/nomoss/commit/90a215232f94eac742f1c835d236d8bcd1ca2107))

## [0.0.12-dev](https://github.com/Tradedal/nomoss/compare/v0.0.11-dev.1...v0.0.12-dev) (2026-12-12)


### Bug Fixes

* **release:** stage npm previews for approval ([bccc173](https://github.com/Tradedal/nomoss/commit/bccc173b7b9ec289b85887cc5b1cf804cbe97226))


### Miscellaneous Chores

* **release:** prepare the 0.0.12-dev preview ([fcf9da1](https://github.com/Tradedal/nomoss/commit/fcf9da1fa83cb763960723d1fdf3ac0dd273101e))

## [0.0.11-dev.1](https://github.com/Tradedal/nomoss/compare/v0.0.11-dev...v0.0.11-dev.1) (2026-12-11)


### Bug Fixes

* **aws:** restore typed inputs on full Query clients ([21229ff](https://github.com/Tradedal/nomoss/commit/21229ff8d937f9e0d4557b490408fc5f805c0880))
* **codegen:** keep generated resource types aligned with their schemas ([f112f9b](https://github.com/Tradedal/nomoss/commit/f112f9b3d5a26ac71d73da1228beb5ea15f0d2fa))

## [0.0.11-dev](https://github.com/Tradedal/nomoss/compare/v0.0.9-dev...v0.0.11-dev) (2026-12-11)


### Features

* **aws:** bootstrap stack targets and select roles automatically ([3d8eb76](https://github.com/Tradedal/nomoss/commit/3d8eb764a097b1918a59f6fcb8fc1e35bfa35ace))
* **aws:** connect EventBridge rules to Lambda and manage failure reporting ([96ca6e9](https://github.com/Tradedal/nomoss/commit/96ca6e95a3f8039f4a4b066a80c43f59c10cb64b))
* **aws:** integrate private subnet egress through NAT gateways ([4a5884d](https://github.com/Tradedal/nomoss/commit/4a5884d0472837a820d9f03554a812698af2f797))
* **aws:** manage cross-account resource shares through RAM ([00cb057](https://github.com/Tradedal/nomoss/commit/00cb0578ce756422a709eed95469b5c733972e30))
* **aws:** manage Items API resources and resume Lambda VPC teardown ([2c79b69](https://github.com/Tradedal/nomoss/commit/2c79b6986ddbff6ef7c7fcfbc7474a37aaf69705))
* **aws:** manage private subnet egress through NAT gateways ([c03e123](https://github.com/Tradedal/nomoss/commit/c03e123b015bae7e2dd16f6414bb53472c1adb48))
* **aws:** manage Systems Manager parameters in native stacks ([6622379](https://github.com/Tradedal/nomoss/commit/662237904090a2fbbe1bc71afa556a7b7a41a773))
* **aws:** publish standalone clients for Node and browser runtimes ([cdd15b9](https://github.com/Tradedal/nomoss/commit/cdd15b919fde7e070d9ef5302d43d9c02569fc28))
* **aws:** reference resource outputs in dependent inputs ([b219df1](https://github.com/Tradedal/nomoss/commit/b219df1d201fad8090c0fa45010b5a1014a45524))
* **aws:** run application commands with the bootstrap deploy role ([e528e35](https://github.com/Tradedal/nomoss/commit/e528e35c15803679390dc95239c2790a9728df9a))
* **aws:** run native resource policies as Effect services ([97cbadc](https://github.com/Tradedal/nomoss/commit/97cbadcfd2966ec83f8a2290c8301e5335316cb8))
* **aws:** serve private S3 sites through CloudFront with ACM and Route 53 ([335f82b](https://github.com/Tradedal/nomoss/commit/335f82b6abdfad31b3c93575692c2455f1b659bd))
* **core:** support adopting existing resources into stacks ([ff7a18c](https://github.com/Tradedal/nomoss/commit/ff7a18c8dff685451e4d0cd91951045b6fb53905))
* **examples:** deploy a private Items API with Nomoss ([1295b08](https://github.com/Tradedal/nomoss/commit/1295b08eea07f52f8cdef3fa4eafe534743bbee3))
* **route53:** adopt and manage all DNS record types ([1fcd857](https://github.com/Tradedal/nomoss/commit/1fcd8572d5ec1c52244ad645a750c0d69cbae30b))
* **route53:** manage public hosted zones and DNS records ([5c62de2](https://github.com/Tradedal/nomoss/commit/5c62de21a112dce49e5f1bd7942a359e1628e720))
* **stack:** persist cleanup data for interrupted resource removals ([8044b96](https://github.com/Tradedal/nomoss/commit/8044b969ebb5ed44efe7223f9e4a7b2be7ef2eb9))


### Bug Fixes

* **aws:** load the XML reader through a static import ([e3dadcc](https://github.com/Tradedal/nomoss/commit/e3dadcc4d916dadbdec82423e543e7ad0a4e637b))
* **aws:** resolve shared profile credentials before assuming roles ([57f121c](https://github.com/Tradedal/nomoss/commit/57f121ca803337102e24254bfae7778393c70687))
* **aws:** retry ACM deletion while certificates are associated ([3dd8b63](https://github.com/Tradedal/nomoss/commit/3dd8b63bcecc0def95d343d6bf51db2d041b3d5b))
* **aws:** ship all generated CloudWatch Logs declarations ([7c1c62f](https://github.com/Tradedal/nomoss/commit/7c1c62f2a5134076ef2f3cfa8683feb07812b447))
* **aws:** validate the split XML reader with the Effect compiler ([cae31bc](https://github.com/Tradedal/nomoss/commit/cae31bc4708316822546ef99bf1bca9884c56ee4))
* **codegen:** validate generated CloudWatch Logs declarations ([9c576ab](https://github.com/Tradedal/nomoss/commit/9c576ab91ec37a1470b5f81ae8077141f707099b))
* **core:** keep dependent resources unchanged when their inputs stay the same ([8d99029](https://github.com/Tradedal/nomoss/commit/8d9902950462ac0b52943bbe070e64b17a6f1536))
* **core:** preserve stack state after interrupted changes ([217fa7b](https://github.com/Tradedal/nomoss/commit/217fa7b2417338789f2f04022a4f433ac0a682b8))
* **route53:** plan replacements when record identities change ([35738dd](https://github.com/Tradedal/nomoss/commit/35738dd8b82282443e180afa63887ee7ecb2fded))
* **s3:** accept the no-content response after applying a bucket policy ([a5845ce](https://github.com/Tradedal/nomoss/commit/a5845ce35bffc5f0d160fd14a9e2fcdbec8815fd))
* **stack:** preserve resource identity and manage apply execution ([a4eed72](https://github.com/Tradedal/nomoss/commit/a4eed72163eb28e4cf8754982ad599387d34f525))
* **stack:** resolve inputs from resource output references only ([8a0fcb4](https://github.com/Tradedal/nomoss/commit/8a0fcb48c2092027cea6f28bd20b030600419e0d))
* **stack:** retain AWS identifiers during in-place updates ([258a96f](https://github.com/Tradedal/nomoss/commit/258a96fe50485d45a935c0f6e09e40e151801008))
* **stack:** stop in-progress declarations when the runtime closes ([8dc53bc](https://github.com/Tradedal/nomoss/commit/8dc53bc69e5d528c4868b3e65fcef33d2d6ba84e))
* **stripe:** recover interrupted creates and confirm resource changes ([b54f43d](https://github.com/Tradedal/nomoss/commit/b54f43df481a1129a457999cec995e91ebd9d810))


### Performance Improvements

* **stack:** start resources as soon as their prerequisites finish ([496ddf3](https://github.com/Tradedal/nomoss/commit/496ddf3a79be17ab8ae06a0ad63879f0cf6dcc5e))


### Miscellaneous Chores

* **release:** prepare the 0.0.11-dev preview ([5df7421](https://github.com/Tradedal/nomoss/commit/5df7421165946206dd3efda93e573bb90dbef544))

## [0.0.9-dev](https://github.com/Tradedal/nomoss/compare/v0.0.8...v0.0.9-dev) (2026-12-02)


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
