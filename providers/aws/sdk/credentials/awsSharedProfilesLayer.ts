import { NodeFileSystem, NodePath } from "@effect/platform-node-shared";
import { Layer } from "effect";
import { AwsSharedProfiles } from "../client-core/awsSharedProfiles.js";

/**
 * Provide the awsSharedProfilesLayer Layer so the client and credential
 * provider can use the same AWS profile on Node. IAM Identity Center also
 * needs the supplied filesystem to save refreshed sign-in tokens.
 *
 * @see ../../../../refs/effect/packages/platform/node-shared/src/NodeFileSystem.ts (layer)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const awsSharedProfilesLayer = AwsSharedProfiles.layer.pipe(
  Layer.provideMerge(Layer.merge(NodeFileSystem.layer, NodePath.layer)),
);
