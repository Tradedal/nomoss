import {
  CreatePortalProductRequest,
  CreatePortalRequest,
  CreateProductPageRequest,
  CreateProductRestEndpointPageRequest,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { Effect, Schema } from "effect";
import { resourceRequest } from "../resourceRequest.js";

/**
 * The portalRequests codecs keep stack properties and SDK requests on the
 * same contract. The declaration generator reads each codec's encoded
 * struct and the corresponding policy decodes the resolved properties.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (CreatePortalRequest, CreatePortalProductRequest, CreateProductPageRequest and CreateProductRestEndpointPageRequest)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
export const portalRequests = {
  portal: resourceRequest(CreatePortalRequest),
  product: resourceRequest(CreatePortalProductRequest),
  page: resourceRequest(CreateProductPageRequest),
  restPage: resourceRequest(CreateProductRestEndpointPageRequest),
};

/**
 * API Gateway keeps the previous description when an update omits it.
 * Empty text clears that description when the stack withdraws it.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (withDecodingDefaultTypeKey)
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (UpdatePortalProductRequest)
 */
export const portalProductWithDescription = resourceRequest(
  CreatePortalProductRequest.pipe(
    Schema.fieldsAssign({
      description: Schema.requiredKey(
        CreatePortalProductRequest.fields.description,
      ).pipe(Schema.withDecodingDefaultTypeKey(Effect.succeed(""))),
    }),
  ),
);
