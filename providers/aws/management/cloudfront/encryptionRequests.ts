import {
  CreateFieldLevelEncryptionConfigRequest,
  CreateFieldLevelEncryptionProfileRequest,
} from "@nomoss/aws-sdk/cloudfront/schemas";
import { resourceRequest } from "../resourceRequest.js";

/**
 * The SDK codecs define the settings for encryption of selected request
 * fields. The generator uses the same member types that the policy decodes
 * before sending a profile or configuration to CloudFront.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (CreateFieldLevelEncryptionConfigRequest and CreateFieldLevelEncryptionProfileRequest)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
export const encryptionRequests = {
  config: resourceRequest(CreateFieldLevelEncryptionConfigRequest),
  profile: resourceRequest(CreateFieldLevelEncryptionProfileRequest),
};
