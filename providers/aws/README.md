# @nomoss/aws-provider

A Nomoss stack uses this provider to manage resources such as SQS queues, S3 buckets, and IAM roles. A generated declaration describes the AWS resource. A management policy decides which changes can happen in place, which require replacement, and when AWS has applied the change.

Check [AWS resource coverage](https://github.com/Tradedal/nomoss/blob/v0.0.12/docs/application/aws-resource-coverage.md) before adopting an existing resource or applying a declaration. For direct API calls, use [AWS SDK](https://github.com/Tradedal/nomoss/tree/v0.0.12/providers/aws/sdk#readme).

## Install

Use Node.js 24 or later. Run `npm view @nomoss/aws-provider peerDependencies` to check which versions of Nomoss and Effect this provider accepts.

```sh
npm install nomoss @nomoss/aws-provider effect@4.2.1
```

Import stack configuration from `@nomoss/aws-provider` and resource declarations from paths such as `@nomoss/aws-provider/resources/sqs/queue`. The [queue example](https://github.com/Tradedal/nomoss/blob/v0.0.12/examples/queue/application.ts) composes the AWS provider with local stack state.

## License

[MIT](LICENSE)
