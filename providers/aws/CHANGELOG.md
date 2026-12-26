# Changelog

## [0.0.15-dev.1](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.15-dev...aws-provider-v0.0.15-dev.1) (2026-12-26)


### Features

* **aws:** deliver CloudWatch logs to an archive and manage Athena workgroups ([8cf6798](https://github.com/Tradedal/nomoss/commit/8cf67985029b8360075ae6c4a0eed1cd9e1ce5cf))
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
