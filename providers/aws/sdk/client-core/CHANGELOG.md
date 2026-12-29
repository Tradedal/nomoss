# Changelog

## [0.0.18](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.17...aws-sdk-core-v0.0.18) (2026-12-29)


### Features

* **aws:** manage organization access and account budgets ([ddb9c9d](https://github.com/Tradedal/nomoss/commit/ddb9c9da22615cad3e66ad02b8cf7653e57e058b))
* **aws:** promote Organizations, account access, budgets and DynamoDB support ([b224b19](https://github.com/Tradedal/nomoss/commit/b224b195c87a03199eb645dc0a5d6a837f2dbbea))

## [0.0.17](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.16...aws-sdk-core-v0.0.17) (2026-12-28)

Set `retryMode` to `"adaptive"` to slow down a client after AWS throttles its requests. Successful requests gradually restore that client's rate. Other clients keep their own rates. Standard retries remain the default.

AWS Query now accepts an empty result element when RDS acknowledges a request to deregister proxy targets.

## [0.0.16](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.15...aws-sdk-core-v0.0.16) (2026-12-26)

Fixed a decoding error when AWS returns `{}` for a successful operation that declares no response content.

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.14...aws-sdk-core-v0.0.15) (2026-12-23)

S3 Tables requests now use the AWS account in the table ARN. For `PutRows` and `GetChannel`, the client builds the regional service URL from that account and checks that the ARN matches the configured region and AWS partition.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.13...aws-sdk-core-v0.0.14) (2026-12-23)

### Fixes

Fix strict TypeScript compatibility for HTTP responses and event stream decoding.
