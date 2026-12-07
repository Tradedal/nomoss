import { awsClientConfigurationLayerLive } from "@nomoss/aws/credentials";
import { Layer } from "effect";
import { resourceStackRuntimeLayer } from "nomoss/core/runtime/stackRuntimeLayer";
import { providerResourceCommandPolicyLayerLive } from "nomoss/providers/commands";
import { awsResourcePoliciesLayer } from "./management/resourcePolicies.js";
import { awsResourceLifecycleLayer } from "./stack.js";

export { AwsClientConfig, AwsRegion } from "@nomoss/aws/config";
export { awsClientConfigLayer } from "@nomoss/aws/credentials";
export {
  AwsEnvironment,
  type AwsResolvedEnvironment,
} from "./awsEnvironment.js";

export const awsServiceResourceCommandLayer = awsResourcePoliciesLayer.pipe(
  Layer.provideMerge(awsResourceLifecycleLayer),
);

export const AwsProviderLive = providerResourceCommandPolicyLayerLive.pipe(
  Layer.provideMerge(awsServiceResourceCommandLayer),
);

/**
 * The awsNativeStackLayer Layer connects native command execution to core's
 * stack runtime. Applications supply state storage, the secret policy, AWS
 * configuration, and HTTP transport in the same graph as their declarations.
 */
export const awsNativeStackLayer = resourceStackRuntimeLayer.pipe(
  Layer.provideMerge(AwsProviderLive),
);

/**
 * The awsNativeStackLayerLive Layer lets a stack execute native AWS commands
 * with environment credentials and fetch transport. The application supplies
 * state storage and its secret policy through the same runtime.
 */
export const awsNativeStackLayerLive = awsNativeStackLayer.pipe(
  Layer.provide(awsClientConfigurationLayerLive),
);
