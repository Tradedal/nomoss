export {
  AwsClientConfig,
  AwsClientConfiguration,
  AwsCredentials,
  AwsHttpTransport,
  awsClientLayer,
  makeAwsClientLayer,
} from "./awsClientLayer.js";
export { AwsClient } from "./awsClientService.js";
export { awsPrefixHeaders } from "./awsHeaderCodec.js";
export {
  awsHttpApiClient,
  awsHttpOperationClient,
  awsSessionOperationClient,
} from "./awsHttpApiClient.js";
