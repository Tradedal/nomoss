import {
  CreateWebFunctionEndpointRequest,
  CreateWebFunctionRequest,
  CreateWebFunctionRevisionRequest,
} from "@nomoss/aws-sdk/lambda-web/schemas";
import { resourceRequest } from "../resourceRequest.js";

/**
 * The declaration generator and the management policies use the encoded and
 * decoded forms of the same AWS contracts. The revision request and the web
 * function request share Lambda's build configuration.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-web/service/2025-03-07/lambda-web-2025-03-07.json (CreateWebFunctionRequest, CreateWebFunctionRevisionRequest and CreateWebFunctionEndpointRequest)
 * @see ../resourceRequest.ts (resourceRequest)
 */
export const webFunctionRequests = {
  function: resourceRequest(CreateWebFunctionRequest),
  revision: resourceRequest(CreateWebFunctionRevisionRequest),
  endpoint: resourceRequest(CreateWebFunctionEndpointRequest),
};
