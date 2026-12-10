import { AwsClientConfigurationError } from "../client-core/awsClientConfigurationError.js";

export const credentialModuleLoadError = () =>
  new AwsClientConfigurationError({
    message: "Could not load the selected AWS credential provider.",
  });
