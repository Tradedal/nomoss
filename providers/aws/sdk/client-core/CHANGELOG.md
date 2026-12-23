# Changelog

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.14...aws-sdk-core-v0.0.15) (2026-12-23)

### S3 Tables requests

For `PutRows` and `GetChannel`, the client uses the account ID in the table ARN to construct the regional S3 Tables URL. If the ARN belongs to a different region or AWS partition, the client rejects the request before it reaches AWS.

A custom URL overrides the regional address. In that case, the client uses its configured region and skips the region and partition checks on the ARN.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.13...aws-sdk-core-v0.0.14) (2026-12-23)

### Fixes

Fix strict TypeScript compatibility for HTTP responses and event stream decoding.
