# Changelog

## [0.0.16](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.15...aws-provider-v0.0.16) (2026-12-26)


### Features

* **aws:** deliver CloudWatch logs to an archive and manage Athena workgroups ([66a948c](https://github.com/Tradedal/nomoss/commit/66a948c4c4ff7c5c7650941b7349033452b10e41))
* **stacks:** deploy dependent AWS stacks from applied outputs ([417ea50](https://github.com/Tradedal/nomoss/commit/417ea505760b20d6110a4e1c301129d7b5e72dd5))


### Bug Fixes

* **aws:** deploy local Lambda assets through dependent stacks ([817ba70](https://github.com/Tradedal/nomoss/commit/817ba7024203a5cde8e6bf8d00097b2b74645e46))
* **cloudfront:** preserve distribution settings and read optional security policies ([aea4ab1](https://github.com/Tradedal/nomoss/commit/aea4ab1b4ce87b63e63548585c6517836d9ca68e))
* **stack:** correct replacement previews and CloudFront policy requests ([487daf7](https://github.com/Tradedal/nomoss/commit/487daf7bd75ebeb8af6a506a753d236a056f5f1a))

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.14...aws-provider-v0.0.15) (2026-12-23)

### Documentation

Updated resource coverage, deployment configuration and examples. Compatible with the new AWS SDK core.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/v0.0.13...aws-provider-v0.0.14) (2026-12-16)

### AWS provider

CLI bootstrap, reviewable CloudFormation templates, and expanded management coverage from 93 to 151 resources including ECS, RDS, DynamoDB GlobalTable, ELBv2 and Step Functions.
