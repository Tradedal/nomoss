import { Layer } from "effect";
import { ConfiguredStateSecretServiceLayer } from "./stateSecretService.js";
import { resourceStateFileStorage } from "./stateStore.js";

/**
 * Pass the producer's project root to read its .nomoss/state directory from
 * another project. The default is the current directory. Both projects need
 * the secret store selected by NOMOSS_STATE_SECRET_STORE.
 */
export const localState = (projectRoot?: string) =>
  Layer.merge(
    resourceStateFileStorage(projectRoot),
    ConfiguredStateSecretServiceLayer,
  );
