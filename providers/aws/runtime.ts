import { awsClientLayer } from "@nomoss/aws";
import { awsClientConfigurationLayerLive } from "@nomoss/aws/credentials";
import { Layer } from "effect";
import { Digest } from "effect/crypto";
import { resourceModelLayer } from "nomoss/core/resource/model";
import { resourceStabilizationLayer } from "nomoss/core/resource/resourceStabilization";
import { resourceStackRuntimeLayer } from "nomoss/core/runtime/stackRuntimeLayer";
import { providerResourceCommandPolicyLayerLive } from "nomoss/providers/commands";
import { AwsEnvironment } from "./awsEnvironment.js";
import { awsResourcePoliciesLayer } from "./management/resourcePolicies.js";

export { AwsClientConfig, AwsRegion } from "@nomoss/aws/config";
export { awsClientConfigLayer } from "@nomoss/aws/credentials";
export {
  AwsEnvironment,
  type AwsResolvedEnvironment,
} from "./awsEnvironment.js";

const awsResourceServices = Layer.mergeAll(
  AwsEnvironment.layer,
  Digest.layerWebCrypto,
  resourceModelLayer,
  resourceStabilizationLayer,
).pipe(Layer.provideMerge(awsClientLayer));

export const awsServiceResourceCommandLayer = awsResourcePoliciesLayer.pipe(
  Layer.provideMerge(awsResourceServices),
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
