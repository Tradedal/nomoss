# @nomoss/aws-http-node

Use this package when an AWS client needs native HTTP on Node.js. `awsClientNodeLayerFromEnvironment` uses the environment's region and temporary signing keys. `awsClientNodeLayerWithCredentialProvider` accepts a credential provider that can supply fresh keys as requests are signed.

For Kinesis `SubscribeToShard`, import `awsClientNodeHttp2Layer` from `@nomoss/aws-http-node/http2` and provide the credential Layer. The owning Effect scope closes the transport connections.

```sh
npm install @nomoss/aws-sdk@dev @nomoss/aws-http-node@dev effect@4.2.1
```
