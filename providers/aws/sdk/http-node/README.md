# @nomoss/aws-http-node

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

`@nomoss/aws-http-node` connects the Nomoss AWS SDK to the native HTTP clients in Node.js 24 and later. Choose HTTP/1 for ordinary requests or HTTP/2 for operations that require it, such as Kinesis shard subscriptions.

## Installation

```sh
npm install @nomoss/aws-sdk @nomoss/aws-http-node effect@4.2.1
```

## HTTP/1 requests

For [credentials from the environment](../README.md#configuration), provide `awsClientNodeLayerFromEnvironment` from `@nomoss/aws-http-node`. If the application obtains its own credentials, pass the provider Layer to `awsClientNodeLayerWithCredentialProvider`.

## Kinesis record streams

For `SubscribeToShard`, import `awsClientNodeHttp2Layer` from `@nomoss/aws-http-node/http2`. Set `AWS_REGION` and supply an `AwsCredentialProvider` Layer. Keep the Effect scope open while you consume the records. Closing it releases both HTTP/1 and HTTP/2 connections.

See [transport choices](../../../../docs/sdk/aws-sdk-feature-support.md#transports-and-streaming) for other streaming operations.

## License

[MIT](LICENSE)
