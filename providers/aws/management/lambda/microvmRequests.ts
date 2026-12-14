import { RunMicrovmRequest } from "@nomoss/aws-sdk/lambda-microvms/schemas";
import { Struct } from "effect";
import { resourceRequest } from "../resourceRequest.js";

/**
 * A stack generation supplies the RunMicrovm retry token. Applications can
 * declare the modeled execution settings without choosing that token.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-microvms/service/2025-09-09/lambda-microvms-2025-09-09.json (RunMicrovmRequest)
 */
export const microvmRunRequest = resourceRequest(
  RunMicrovmRequest.mapFields(Struct.omit(["clientToken"])),
);
