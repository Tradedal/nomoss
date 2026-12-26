# Changelog

## [0.0.16](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.15...aws-provider-v0.0.16) (2026-12-26)

Nomoss now deploys dependent AWS stacks in one command. It deploys each shared prerequisite once and uses its saved outputs to plan dependent stacks. Stacks deployed independently can also read outputs from a previous deployment.

- The AWS provider now manages CloudWatch Logs delivery sources, destinations and deliveries. Stacks can route logs from supported AWS resources to an archive.
- Stacks can create Athena workgroups, configure query settings and enable or disable workgroups. If configuration fails after creation, the next deployment resumes with the existing workgroup.
- Fixed the "no prepared artifact" error when a dependent stack deploys updated Lambda code from a local directory.
- CloudFront distribution updates now tolerate changes in the order of aliases and origins while preserving cache behavior priority. Cache and origin request policies no longer send empty lists for unspecified settings.

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.14...aws-provider-v0.0.15) (2026-12-23)

### Documentation

Updated resource coverage, deployment configuration and examples. Compatible with the new AWS SDK core.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/v0.0.13...aws-provider-v0.0.14) (2026-12-16)

### AWS provider

CLI bootstrap, reviewable CloudFormation templates, and expanded management coverage from 93 to 151 resources including ECS, RDS, DynamoDB GlobalTable, ELBv2 and Step Functions.
