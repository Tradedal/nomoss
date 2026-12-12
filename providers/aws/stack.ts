import { awsClientLayer } from "@nomoss/aws-sdk-core";
import { Layer } from "effect";
import { Digest } from "effect/crypto";
import { resourceModelLayer } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { resourceStabilizationLayer } from "nomoss/core/resource/resourceStabilization";
import { resourceStackRuntimeLayer } from "nomoss/core/runtime/stackRuntimeLayer";
import { providerResourceCommandPolicyLayerLive } from "nomoss/providers/commands";
import { AwsEnvironment } from "./awsEnvironment.js";
import { AwsResourceEntries } from "./management/resourceEntries.js";
import { AwsResourceTags } from "./management/resourceTags.js";

const awsResourceServices = Layer.mergeAll(
  AwsEnvironment.layer,
  AwsResourceTags.layer,
  Digest.layerWebCrypto,
  resourceModelLayer,
  resourceStabilizationLayer,
).pipe(Layer.provideMerge(AwsResourceEntries.layer));

export const awsResourceLifecycleLayer = ResourceLifecycle.layer.pipe(
  Layer.provideMerge(awsResourceServices),
);

/**
 * The awsNativeStackServicesLayer supplies the stack, dispatcher, and shared
 * AWS services for applications that provide their own resource registrations.
 * Provide it to those registrations with Layer.provideMerge so declarations
 * and policies use the same ResourceModel.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const awsNativeStackServicesLayer = resourceStackRuntimeLayer.pipe(
  Layer.provideMerge(providerResourceCommandPolicyLayerLive),
  Layer.provideMerge(awsResourceLifecycleLayer),
  Layer.provideMerge(awsClientLayer),
);
