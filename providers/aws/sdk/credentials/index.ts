export { AwsSessionCredentials as AwsStsCredentials } from "@nomoss/aws-sdk-core/credential-session";
export { awsAssumeRoleCredentialsLayer } from "./awsAssumeRole.js";
export { awsClientConfigLayerFromProvider } from "./awsClientConfig.js";
export {
  awsClientConfigLayer,
  awsDefaultCredentialsLayer,
} from "./awsDefaultCredentials.js";
