import {
  CreatePortalProductResponseContent,
  CreatePortalResponseContent,
  CreateProductPageResponseContent,
  CreateProductRestEndpointPageResponseContent,
} from "@nomoss/aws/apigatewayv2/schemas";
import { Struct } from "effect";
import { portalRequests } from "../../../providers/aws/management/apigatewayv2/portalRequests.js";
import { resourceRequest } from "../../../providers/aws/management/resourceRequest.js";

/**
 * API Gateway addresses a page within its product. The stack replaces
 * the page if it moves to another product or documents a different REST
 * operation. The SDK describes each request but leaves these choices to
 * the resource catalog.
 *
 * @see ../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (CreateProductRestEndpointPage and UpdateProductRestEndpointPage)
 * @see ../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 * @see ../../../refs/effect/packages/effect/src/Struct.ts (assign)
 */
export const sdkResources = {
  "AWS::ApiGatewayV2::Portal": {
    input: portalRequests.portal.from,
    outputs: Struct.pick(
      resourceRequest(CreatePortalResponseContent).from.fields,
      ["PortalId", "PortalArn"],
    ),
    createOnly: [],
    registry: { primaryIdentifier: ["/properties/PortalId"], taggable: true },
  },
  "AWS::ApiGatewayV2::PortalProduct": {
    input: portalRequests.product.from,
    outputs: Struct.pick(
      resourceRequest(CreatePortalProductResponseContent).from.fields,
      ["PortalProductId", "PortalProductArn"],
    ),
    createOnly: [],
    registry: {
      primaryIdentifier: ["/properties/PortalProductId"],
      taggable: true,
    },
  },
  "AWS::ApiGatewayV2::ProductPage": {
    input: portalRequests.page.from,
    outputs: Struct.pick(
      resourceRequest(CreateProductPageResponseContent).from.fields,
      ["ProductPageId", "ProductPageArn"],
    ),
    createOnly: ["PortalProductId"],
    registry: {
      primaryIdentifier: ["/properties/ProductPageId"],
      taggable: false,
    },
  },
  "AWS::ApiGatewayV2::ProductRestEndpointPage": {
    input: portalRequests.restPage.from,
    outputs: Struct.pick(
      resourceRequest(CreateProductRestEndpointPageResponseContent).from.fields,
      ["ProductRestEndpointPageId", "ProductRestEndpointPageArn"],
    ),
    createOnly: ["PortalProductId", "RestEndpointIdentifier"],
    registry: {
      primaryIdentifier: ["/properties/ProductRestEndpointPageId"],
      taggable: false,
    },
  },
} as const;
