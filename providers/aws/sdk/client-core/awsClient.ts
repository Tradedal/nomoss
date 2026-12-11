export {
  AwsClientConfig,
  AwsClientConfiguration,
  AwsCredentials,
} from "./awsClientConfig.js";
export { awsClientLayer, makeAwsClientLayer } from "./awsClientLayer.js";
export { AwsClient } from "./awsClientService.js";
export { awsPrefixHeaders } from "./awsHeaderCodec.js";
export {
  awsHttpApiClient,
  awsHttpOperationClient,
  awsSessionOperationClient,
} from "./awsHttpApiClient.js";
export { AwsHttpTransport } from "./awsHttpTransport.js";
