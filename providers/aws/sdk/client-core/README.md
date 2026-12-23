# @nomoss/aws-sdk-core

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

AWS service clients share configuration services and model types from `@nomoss/aws-sdk-core`. The [AWS SDK](../README.md) installs this package automatically. Add it as a direct dependency if your application imports those types or supplies its own configuration, such as a region that overrides the environment.

## Override the AWS region

To select a region independently of `AWS_REGION`, install the core package in your Node.js 24 project:

```sh
npm install @nomoss/aws-sdk-core effect@4.2.1
```

Import `AwsRegion` from `@nomoss/aws-sdk-core/config` and `AwsRegionName` from `@nomoss/aws-sdk-core/model`. Supply `Option.some(AwsRegionName.make("us-east-1"))` to `AwsRegion` when you configure the client. The client then uses `us-east-1` even if the environment specifies another region.

To read both the region and credentials from a shared profile, use the [credential package](../credentials/README.md).

## License

[MIT](LICENSE)
