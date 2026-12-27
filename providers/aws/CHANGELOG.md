# Changelog

## [0.0.15-dev.1](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.15-dev...aws-provider-v0.0.15-dev.1) (2026-12-27)


### Features

* **aws:** configure CloudWatch anomaly detectors ([7d97f3c](https://github.com/Tradedal/nomoss/commit/7d97f3c960b0b9938e6b076caf82f8939336e7d8))
* **aws:** deliver CloudWatch logs to an archive and manage Athena workgroups ([8cf6798](https://github.com/Tradedal/nomoss/commit/8cf67985029b8360075ae6c4a0eed1cd9e1ce5cf))
* **aws:** deliver CloudWatch metrics to S3 through Firehose ([da422c9](https://github.com/Tradedal/nomoss/commit/da422c94e8a9d4746b6a90cb4cfeb02343a96d7a))
* **aws:** deploy EC2 instances with persistent EBS volumes ([5b2b047](https://github.com/Tradedal/nomoss/commit/5b2b04769c83905ec6d5c92e6bbbd929e3921ebc))
* **aws:** deploy EC2 workloads, route events and manage database access ([3adec54](https://github.com/Tradedal/nomoss/commit/3adec5491268e623b0e0b8e653f9338783204443))
* **aws:** manage EC2 security groups alongside separate rules ([b5b8043](https://github.com/Tradedal/nomoss/commit/b5b80433d3a78120bdea499cf6094c25428b4c88))
* **aws:** manage EventBridge buses, archive retention and permissions ([3714a6d](https://github.com/Tradedal/nomoss/commit/3714a6dcfdc7726f92a77a3b0a876b5dcd1af35d))
* **aws:** manage Kinesis streams and subscribe registered consumers ([21d3bbd](https://github.com/Tradedal/nomoss/commit/21d3bbd56b79a7451d705f72f74ade27c762907f))
* **aws:** manage Logs Insights queries and CloudWatch Logs account policies ([e0599e4](https://github.com/Tradedal/nomoss/commit/e0599e4af823ca5822bf0330b4d50515509d7463))
* **aws:** manage RDS instance and cluster parameter groups ([c7f08fd](https://github.com/Tradedal/nomoss/commit/c7f08fd0f04aa5de0ebdad2d974725d6280888d7))
* **aws:** manage RDS proxies, connection pools and database registrations ([2992a49](https://github.com/Tradedal/nomoss/commit/2992a490436d123fa759e82b84f8eb0b58f2df15))
* **aws:** manage S3 access points and their policies ([cb86e87](https://github.com/Tradedal/nomoss/commit/cb86e87ed127815e935677a4aba922241f89f317))
* **aws:** publish EC2 launch template versions ([aa6bb5c](https://github.com/Tradedal/nomoss/commit/aa6bb5cd96b4eb3fdb53bbcba59893a9cf39d0a2))
* **aws:** publish Systems Manager documents and manage associations ([61fdffe](https://github.com/Tradedal/nomoss/commit/61fdffedf1fcdd741cb723577976b69f4146b1b2))
* **aws:** register maintenance tasks and targets in Systems Manager ([b189de2](https://github.com/Tradedal/nomoss/commit/b189de2d20fdb9d88c5d21ff78d5313dbda78be7))
* **aws:** schedule deliveries with EventBridge Scheduler ([27ca31d](https://github.com/Tradedal/nomoss/commit/27ca31d44a7f7816e1dee7ef0bdc53b8f8b193ac))
* deploy AWS workloads, adapt retries and trade through Clear Street ([517a45e](https://github.com/Tradedal/nomoss/commit/517a45e859355a1afd181025064b4ad842cf43cd))
* preview and deploy example stacks with the Nomoss CLI ([00d7e11](https://github.com/Tradedal/nomoss/commit/00d7e1198325f4d32ef3ad5f863bf2ed5443138c))
* **stacks:** deploy dependent AWS stacks from applied outputs ([4a2b7d6](https://github.com/Tradedal/nomoss/commit/4a2b7d6b955f2aae6746e247730ca071ae9a6072))


### Bug Fixes

* **aws:** deploy local Lambda assets through dependent stacks ([b1945f2](https://github.com/Tradedal/nomoss/commit/b1945f297d79f2eefb13b21cb744ebd2893d4ebe))
* **cloudfront:** preserve distribution settings and read optional security policies ([b2a05aa](https://github.com/Tradedal/nomoss/commit/b2a05aac2029db437e73b3cc4ce826407951fe2c))
* **stack:** correct replacement previews and CloudFront policy requests ([ae5f402](https://github.com/Tradedal/nomoss/commit/ae5f4026896d1e48ca26623b146bd477655e114f))

## [0.0.15-dev](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.14-dev...aws-provider-v0.0.15-dev) (2026-12-17)


### Features

* **aws:** manage IAM, messaging, monitoring, and DNS resources ([ebd14c5](https://github.com/Tradedal/nomoss/commit/ebd14c541a546810d4cf5aeb44371923543c2fb1))
* **aws:** manage listeners, ECS workloads, RDS databases and DynamoDB global tables ([0b23129](https://github.com/Tradedal/nomoss/commit/0b231298740919bf25cd715e31c29243ab9621c5))
* **aws:** manage target groups, listener certificates, EventBridge schemas, secrets and state machines ([55a5030](https://github.com/Tradedal/nomoss/commit/55a5030db418a636e4058136353c84354c45adc1))

## [0.0.14-dev](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.13...aws-provider-v0.0.14-dev) (2026-12-15)


### Features

* **aws:** add bootstrap command and CloudFormation template ([ab84175](https://github.com/Tradedal/nomoss/commit/ab84175b117e3224f8fe004c2e1130671c2dd89c))
* **aws:** expand native network and container management ([c7ea165](https://github.com/Tradedal/nomoss/commit/c7ea165bc6072b0fcb86d21fe9401061a76a7c2c))
