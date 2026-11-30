import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

export { awsHttpEndpoint, awsHttpRequest } from "./awsHttpContract.js";
export {
  awsJsonRpcEmptyOutput,
  optionalRestJsonMember,
} from "./awsJsonCodecs.js";
export {
  awsQueryEmptyOutput,
  awsQueryForm,
  awsQueryOutput,
} from "./awsQueryCodecs.js";
export { awsRestXmlOutput } from "./awsRestXmlCodecs.js";

/**
 * The AwsDownloadBody schema lets generated clients expose bytes as the
 * consumer reads them. Effect's HttpApiSchema.StreamUint8Array defines
 * the stream contract for this package export.
 */
export const AwsDownloadBody = HttpApiSchema.StreamUint8Array();

/**
 * The AwsUploadBody schema lets a caller supply an existing buffer or
 * produce bytes as the HTTP client sends them. The caller must also supply
 * a length when the operation requires one.
 */
export const AwsUploadBody = Schema.Union([Schema.Uint8Array, AwsDownloadBody]);
