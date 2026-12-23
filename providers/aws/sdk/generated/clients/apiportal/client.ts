import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssociateManagedApisRequest,
  AssociateManagedApisResponseContent,
  BadRequestException,
  ConflictException,
  CreateManagedApiRequest,
  CreateManagedApiResponseContent,
  CreatePortalPreviewRequest,
  CreatePortalRequest,
  CreatePortalResponseContent,
  CreateProductApiPageRequest,
  CreateProductApiPageResponseContent,
  CreateProductPageRequest,
  CreateProductPageResponseContent,
  CreateProductRequest,
  CreateProductResponseContent,
  DeleteDiscoveryConfigurationRequest,
  DeleteManagedApiRequest,
  DeleteOrganizationDiscoveryConfigurationRequest,
  DeletePortalRequest,
  DeleteProductApiPageRequest,
  DeleteProductPageRequest,
  DeleteProductRequest,
  DeleteProductSharingPolicyRequest,
  DisassociateManagedApisRequest,
  DisassociateManagedApisResponseContent,
  GetApiInventoryItemRequest,
  GetApiInventoryItemResponseContent,
  GetDiscoveryConfigurationRequest,
  GetDiscoveryConfigurationResponseContent,
  GetManagedApiRequest,
  GetManagedApiResponseContent,
  GetOrganizationDiscoveryConfigurationRequest,
  GetOrganizationDiscoveryConfigurationResponseContent,
  GetPortalRequest,
  GetPortalResponseContent,
  GetProductApiPageRequest,
  GetProductApiPageResponseContent,
  GetProductPageRequest,
  GetProductPageResponseContent,
  GetProductRequest,
  GetProductResponseContent,
  GetProductSharingPolicyRequest,
  GetProductSharingPolicyResponseContent,
  InternalServerException,
  LimitExceededException,
  ListApiInventoryItemsRequest,
  ListApiInventoryItemsResponseContent,
  ListDiscoveryStatusesRequest,
  ListDiscoveryStatusesResponseContent,
  ListManagedApiEventsRequest,
  ListManagedApiEventsResponseContent,
  ListManagedApisRequest,
  ListManagedApisResponseContent,
  ListPortalsRequest,
  ListPortalsResponseContent,
  ListProductApiPagesRequest,
  ListProductApiPagesResponseContent,
  ListProductPagesRequest,
  ListProductPagesResponseContent,
  ListProductsRequest,
  ListProductsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PutDiscoveryConfigurationRequest,
  PutDiscoveryConfigurationResponseContent,
  PutOrganizationDiscoveryConfigurationRequest,
  PutOrganizationDiscoveryConfigurationResponseContent,
  PutProductSharingPolicyRequest,
  ResourceNotFoundException,
  StartDiscoveryRequest,
  StopDiscoveryRequest,
  TagResourceRequest,
  UntagResourceRequest,
  UpdatePortalPublishStatusRequest,
  UpdatePortalRequest,
  UpdatePortalResponseContent,
  UpdateProductApiPageRequest,
  UpdateProductApiPageResponseContent,
  UpdateProductPageRequest,
  UpdateProductPageResponseContent,
  UpdateProductRequest,
  UpdateProductResponseContent,
} from "./schemas.js";

export const apiPortalService: AwsServiceDefinition = {
  service: "com.amazonaws.apiportal#APIPortalControlService",
  version: "2026-04-30",
  protocol: "restJson1",
  signingName: "apiportal",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apiportal.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://apiportal.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apiportal.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apiportal.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apiportal.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apiportal.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apiportal-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://apiportal-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apiportal-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apiportal-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apiportal-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apiportal-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apiportal.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://apiportal.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apiportal.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apiportal.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apiportal.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apiportal.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apiportal-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://apiportal-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apiportal-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apiportal-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apiportal-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apiportal-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const apiPortalErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const apiPortalErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const apiPortalErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const apiPortalErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const apiPortalErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const apiPortalErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const associateManagedApisOperation = () =>
  ({
    name: "AssociateManagedApis",
    method: "POST",
    path: "/products/:productId/associate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateManagedApisRequest.mapFields(pick(["productId"])),
      payload: AssociateManagedApisRequest.mapFields(pick(["managedApiIds"])),
    },
    input: AssociateManagedApisRequest,
    output: AssociateManagedApisResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const createManagedApiOperation = () =>
  ({
    name: "CreateManagedApi",
    method: "POST",
    path: "/managedapis",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateManagedApiRequest.mapFields(
        pick(["apiSignature", "tags"]),
      ),
    },
    input: CreateManagedApiRequest,
    output: CreateManagedApiResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorConflictException,
      apiPortalErrorLimitExceededException,
    ],
  }) as const;

const createPortalOperation = () =>
  ({
    name: "CreatePortal",
    method: "POST",
    path: "/portals",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreatePortalRequest.mapFields(
        pick([
          "authorization",
          "portalContent",
          "endpointConfiguration",
          "logoUri",
          "includedProductArns",
          "rumAppMonitorName",
          "tags",
        ]),
      ),
    },
    input: CreatePortalRequest,
    output: CreatePortalResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
    ],
  }) as const;

const createPortalPreviewOperation = () =>
  ({
    name: "CreatePortalPreview",
    method: "POST",
    path: "/portals/:portalId/preview",
    rest: {
      status: 202,
    },
    requestFields: {
      params: CreatePortalPreviewRequest.mapFields(pick(["portalId"])),
    },
    input: CreatePortalPreviewRequest,
    output: Empty(202),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorConflictException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const createProductOperation = () =>
  ({
    name: "CreateProduct",
    method: "POST",
    path: "/products",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateProductRequest.mapFields(
        pick([
          "apiSelectionConfiguration",
          "displayName",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateProductRequest,
    output: CreateProductResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
    ],
  }) as const;

const createProductApiPageOperation = () =>
  ({
    name: "CreateProductApiPage",
    method: "POST",
    path: "/products/:productId/apipages",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateProductApiPageRequest.mapFields(pick(["productId"])),
      payload: CreateProductApiPageRequest.mapFields(
        pick(["displayContent", "tryItState", "managedApiId", "tags"]),
      ),
    },
    input: CreateProductApiPageRequest,
    output: CreateProductApiPageResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const createProductPageOperation = () =>
  ({
    name: "CreateProductPage",
    method: "POST",
    path: "/products/:productId/productpages",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateProductPageRequest.mapFields(pick(["productId"])),
      payload: CreateProductPageRequest.mapFields(
        pick(["displayContent", "tags"]),
      ),
    },
    input: CreateProductPageRequest,
    output: CreateProductPageResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const deleteDiscoveryConfigurationOperation = () =>
  ({
    name: "DeleteDiscoveryConfiguration",
    method: "DELETE",
    path: "/discovery-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: DeleteDiscoveryConfigurationRequest,
    output: Empty(200),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorInternalServerException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const deleteManagedApiOperation = () =>
  ({
    name: "DeleteManagedApi",
    method: "DELETE",
    path: "/managedapis/:managedApiId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteManagedApiRequest.mapFields(pick(["managedApiId"])),
    },
    input: DeleteManagedApiRequest,
    output: Empty(204),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorConflictException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const deleteOrganizationDiscoveryConfigurationOperation = () =>
  ({
    name: "DeleteOrganizationDiscoveryConfiguration",
    method: "DELETE",
    path: "/org-discovery-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: DeleteOrganizationDiscoveryConfigurationRequest,
    output: Empty(200),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorInternalServerException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const deletePortalOperation = () =>
  ({
    name: "DeletePortal",
    method: "DELETE",
    path: "/portals/:portalId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeletePortalRequest.mapFields(pick(["portalId"])),
    },
    input: DeletePortalRequest,
    output: Empty(204),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorConflictException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const deleteProductOperation = () =>
  ({
    name: "DeleteProduct",
    method: "DELETE",
    path: "/products/:productId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteProductRequest.mapFields(pick(["productId"])),
    },
    input: DeleteProductRequest,
    output: Empty(204),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const deleteProductApiPageOperation = () =>
  ({
    name: "DeleteProductApiPage",
    method: "DELETE",
    path: "/products/:productId/apipages/:productApiPageId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteProductApiPageRequest.mapFields(
        pick(["productApiPageId", "productId"]),
      ),
    },
    input: DeleteProductApiPageRequest,
    output: Empty(204),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const deleteProductPageOperation = () =>
  ({
    name: "DeleteProductPage",
    method: "DELETE",
    path: "/products/:productId/productpages/:productPageId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteProductPageRequest.mapFields(
        pick(["productId", "productPageId"]),
      ),
    },
    input: DeleteProductPageRequest,
    output: Empty(204),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const deleteProductSharingPolicyOperation = () =>
  ({
    name: "DeleteProductSharingPolicy",
    method: "DELETE",
    path: "/products/:productId/sharingpolicy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteProductSharingPolicyRequest.mapFields(pick(["productId"])),
    },
    input: DeleteProductSharingPolicyRequest,
    output: Empty(204),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateManagedApisOperation = () =>
  ({
    name: "DisassociateManagedApis",
    method: "POST",
    path: "/products/:productId/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateManagedApisRequest.mapFields(pick(["productId"])),
      payload: DisassociateManagedApisRequest.mapFields(
        pick(["managedApiIds"]),
      ),
    },
    input: DisassociateManagedApisRequest,
    output: DisassociateManagedApisResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const getApiInventoryItemOperation = () =>
  ({
    name: "GetApiInventoryItem",
    method: "GET",
    path: "/api-inventory/item",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetApiInventoryItemRequest.mapFields(
        pick(["path", "method", "port", "host", "resourceArn"]),
      ),
    },
    input: GetApiInventoryItemRequest,
    output: GetApiInventoryItemResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorInternalServerException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const getDiscoveryConfigurationOperation = () =>
  ({
    name: "GetDiscoveryConfiguration",
    method: "GET",
    path: "/discovery-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetDiscoveryConfigurationRequest,
    output: GetDiscoveryConfigurationResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorInternalServerException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const getManagedApiOperation = () =>
  ({
    name: "GetManagedApi",
    method: "GET",
    path: "/managedapis/:managedApiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetManagedApiRequest.mapFields(pick(["managedApiId"])),
    },
    input: GetManagedApiRequest,
    output: GetManagedApiResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const getOrganizationDiscoveryConfigurationOperation = () =>
  ({
    name: "GetOrganizationDiscoveryConfiguration",
    method: "GET",
    path: "/org-discovery-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetOrganizationDiscoveryConfigurationRequest,
    output: GetOrganizationDiscoveryConfigurationResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorInternalServerException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const getPortalOperation = () =>
  ({
    name: "GetPortal",
    method: "GET",
    path: "/portals/:portalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPortalRequest.mapFields(pick(["portalId"])),
    },
    input: GetPortalRequest,
    output: GetPortalResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const getProductOperation = () =>
  ({
    name: "GetProduct",
    method: "GET",
    path: "/products/:productId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProductRequest.mapFields(pick(["productId"])),
      query: GetProductRequest.mapFields(pick(["resourceOwnerAccountId"])),
    },
    input: GetProductRequest,
    output: GetProductResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const getProductApiPageOperation = () =>
  ({
    name: "GetProductApiPage",
    method: "GET",
    path: "/products/:productId/apipages/:productApiPageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProductApiPageRequest.mapFields(
        pick(["productApiPageId", "productId"]),
      ),
      query: GetProductApiPageRequest.mapFields(
        pick(["includeRawDisplayContent", "resourceOwnerAccountId"]),
      ),
    },
    input: GetProductApiPageRequest,
    output: GetProductApiPageResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const getProductPageOperation = () =>
  ({
    name: "GetProductPage",
    method: "GET",
    path: "/products/:productId/productpages/:productPageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProductPageRequest.mapFields(
        pick(["productId", "productPageId"]),
      ),
      query: GetProductPageRequest.mapFields(pick(["resourceOwnerAccountId"])),
    },
    input: GetProductPageRequest,
    output: GetProductPageResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const getProductSharingPolicyOperation = () =>
  ({
    name: "GetProductSharingPolicy",
    method: "GET",
    path: "/products/:productId/sharingpolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProductSharingPolicyRequest.mapFields(pick(["productId"])),
    },
    input: GetProductSharingPolicyRequest,
    output: GetProductSharingPolicyResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const listApiInventoryItemsOperation = () =>
  ({
    name: "ListApiInventoryItems",
    method: "POST",
    path: "/api-inventory",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListApiInventoryItemsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListApiInventoryItemsRequest,
    output: ListApiInventoryItemsResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorInternalServerException,
    ],
  }) as const;

const listDiscoveryStatusesOperation = () =>
  ({
    name: "ListDiscoveryStatuses",
    method: "GET",
    path: "/discovery/statuses",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListDiscoveryStatusesRequest.mapFields(
        pick(["maxResults", "nextToken", "discoverySource"]),
      ),
    },
    input: ListDiscoveryStatusesRequest,
    output: ListDiscoveryStatusesResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorInternalServerException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const listManagedApiEventsOperation = () =>
  ({
    name: "ListManagedApiEvents",
    method: "GET",
    path: "/managedapis/:managedApiId/events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListManagedApiEventsRequest.mapFields(pick(["managedApiId"])),
      query: ListManagedApiEventsRequest.mapFields(
        pick(["maxResults", "nextToken", "startedAfter", "startedBefore"]),
      ),
    },
    input: ListManagedApiEventsRequest,
    output: ListManagedApiEventsResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorInternalServerException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const listManagedApisOperation = () =>
  ({
    name: "ListManagedApis",
    method: "GET",
    path: "/managedapis",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListManagedApisRequest.mapFields(
        pick(["productId", "maxResults", "nextToken"]),
      ),
    },
    input: ListManagedApisRequest,
    output: ListManagedApisResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
    ],
  }) as const;

const listPortalsOperation = () =>
  ({
    name: "ListPortals",
    method: "GET",
    path: "/portals",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPortalsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListPortalsRequest,
    output: ListPortalsResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
    ],
  }) as const;

const listProductApiPagesOperation = () =>
  ({
    name: "ListProductApiPages",
    method: "GET",
    path: "/products/:productId/apipages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListProductApiPagesRequest.mapFields(pick(["productId"])),
      query: ListProductApiPagesRequest.mapFields(
        pick(["nextToken", "maxResults", "resourceOwnerAccountId"]),
      ),
    },
    input: ListProductApiPagesRequest,
    output: ListProductApiPagesResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const listProductPagesOperation = () =>
  ({
    name: "ListProductPages",
    method: "GET",
    path: "/products/:productId/productpages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListProductPagesRequest.mapFields(pick(["productId"])),
      query: ListProductPagesRequest.mapFields(
        pick(["nextToken", "maxResults", "resourceOwnerAccountId"]),
      ),
    },
    input: ListProductPagesRequest,
    output: ListProductPagesResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const listProductsOperation = () =>
  ({
    name: "ListProducts",
    method: "GET",
    path: "/products",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListProductsRequest.mapFields(
        pick(["managedApiId", "maxResults", "nextToken", "resourceOwner"]),
      ),
    },
    input: ListProductsRequest,
    output: ListProductsResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const putDiscoveryConfigurationOperation = () =>
  ({
    name: "PutDiscoveryConfiguration",
    method: "PUT",
    path: "/discovery-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutDiscoveryConfigurationRequest.mapFields(
        pick(["features", "excludedResources", "discoverySources", "tags"]),
      ),
    },
    input: PutDiscoveryConfigurationRequest,
    output: PutDiscoveryConfigurationResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorInternalServerException,
      apiPortalErrorLimitExceededException,
    ],
  }) as const;

const putOrganizationDiscoveryConfigurationOperation = () =>
  ({
    name: "PutOrganizationDiscoveryConfiguration",
    method: "PUT",
    path: "/org-discovery-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutOrganizationDiscoveryConfigurationRequest.mapFields(
        pick([
          "features",
          "discoverySources",
          "exclusionFilters",
          "discoveryFilters",
          "tags",
        ]),
      ),
    },
    input: PutOrganizationDiscoveryConfigurationRequest,
    output: PutOrganizationDiscoveryConfigurationResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorConflictException,
      apiPortalErrorInternalServerException,
      apiPortalErrorLimitExceededException,
    ],
  }) as const;

const putProductSharingPolicyOperation = () =>
  ({
    name: "PutProductSharingPolicy",
    method: "PUT",
    path: "/products/:productId/sharingpolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutProductSharingPolicyRequest.mapFields(pick(["productId"])),
      payload: PutProductSharingPolicyRequest.mapFields(
        pick(["policyDocument", "tags"]),
      ),
    },
    input: PutProductSharingPolicyRequest,
    output: Empty(200),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const startDiscoveryOperation = () =>
  ({
    name: "StartDiscovery",
    method: "POST",
    path: "/discovery/start",
    rest: {
      status: 200,
    },
    requestFields: {
      query: StartDiscoveryRequest.mapFields(pick(["id"])),
    },
    input: StartDiscoveryRequest,
    output: Empty(200),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorConflictException,
      apiPortalErrorInternalServerException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const stopDiscoveryOperation = () =>
  ({
    name: "StopDiscovery",
    method: "POST",
    path: "/discovery/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      query: StopDiscoveryRequest.mapFields(pick(["id"])),
    },
    input: StopDiscoveryRequest,
    output: Empty(200),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorConflictException,
      apiPortalErrorInternalServerException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const updatePortalOperation = () =>
  ({
    name: "UpdatePortal",
    method: "PATCH",
    path: "/portals/:portalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePortalRequest.mapFields(pick(["portalId"])),
      payload: UpdatePortalRequest.mapFields(
        pick([
          "authorization",
          "portalContent",
          "endpointConfiguration",
          "logoUri",
          "rumAppMonitorName",
          "includedProductArns",
        ]),
      ),
    },
    input: UpdatePortalRequest,
    output: UpdatePortalResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorConflictException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const updatePortalPublishStatusOperation = () =>
  ({
    name: "UpdatePortalPublishStatus",
    method: "POST",
    path: "/portals/:portalId/publish",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdatePortalPublishStatusRequest.mapFields(pick(["portalId"])),
      payload: UpdatePortalPublishStatusRequest.mapFields(
        pick(["description", "status"]),
      ),
    },
    input: UpdatePortalPublishStatusRequest,
    output: Empty(202),
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorConflictException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const updateProductOperation = () =>
  ({
    name: "UpdateProduct",
    method: "PATCH",
    path: "/products/:productId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProductRequest.mapFields(pick(["productId"])),
      payload: UpdateProductRequest.mapFields(
        pick([
          "apiSelectionConfiguration",
          "displayName",
          "displayOrder",
          "description",
        ]),
      ),
    },
    input: UpdateProductRequest,
    output: UpdateProductResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const updateProductApiPageOperation = () =>
  ({
    name: "UpdateProductApiPage",
    method: "PATCH",
    path: "/products/:productId/apipages/:productApiPageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProductApiPageRequest.mapFields(
        pick(["productApiPageId", "productId"]),
      ),
      payload: UpdateProductApiPageRequest.mapFields(
        pick(["displayContent", "tryItState"]),
      ),
    },
    input: UpdateProductApiPageRequest,
    output: UpdateProductApiPageResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

const updateProductPageOperation = () =>
  ({
    name: "UpdateProductPage",
    method: "PATCH",
    path: "/products/:productId/productpages/:productPageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProductPageRequest.mapFields(
        pick(["productId", "productPageId"]),
      ),
      payload: UpdateProductPageRequest.mapFields(pick(["displayContent"])),
    },
    input: UpdateProductPageRequest,
    output: UpdateProductPageResponseContent,
    errors: [
      apiPortalErrorAccessDeniedException,
      apiPortalErrorBadRequestException,
      apiPortalErrorLimitExceededException,
      apiPortalErrorResourceNotFoundException,
    ],
  }) as const;

/** Associate one or more Managed APIs with a product. Best-effort — IDs that fail are returned in {@link AssociateManagedApisResponse#failedItems}; IDs that succeed are omitted. Associating an already-associated Managed API is a no-op (not reported as failure). */
export const makeAssociateManagedApis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(associateManagedApisOperation()),
  );

/** Promote a discovered API in the API inventory into the managed API list. */
export const makeCreateManagedApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(createManagedApiOperation()),
  );

/** Creates a portal that publishes documentation for the products it includes. Use UpdatePortalPublishStatus to publish it. */
export const makeCreatePortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(createPortalOperation()),
  );

/** Starts building a preview of the portal's current content. Use GetPortal to check the preview status and get the preview URL. Success means AWS accepted the request. */
export const makeCreatePortalPreview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(createPortalPreviewOperation()),
  );

/** Creates a product. A product groups Managed APIs with their API pages and product pages so a portal can publish them together. */
export const makeCreateProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(createProductOperation()),
  );

/** Creates an API page that documents a Managed API in a product. The page content is generated asynchronously. Use `status` to track it. */
export const makeCreateProductApiPage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(createProductApiPageOperation()),
  );

/** Creates a product page with free-form documentation. A product can have up to 40 pages. */
export const makeCreateProductPage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(createProductPageOperation()),
  );

/** Deletes the discovery configuration and stops any running discovery. Success means AWS accepted the request. */
export const makeDeleteDiscoveryConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(
      deleteDiscoveryConfigurationOperation(),
    ),
  );

/** Deletes a Managed API. Success means AWS accepted the request. */
export const makeDeleteManagedApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(deleteManagedApiOperation()),
  );

/** Deletes the organization-wide discovery configuration and stops any running discovery across the organization. Only the organization management account may call this operation. Success means AWS accepted the request. */
export const makeDeleteOrganizationDiscoveryConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(
      deleteOrganizationDiscoveryConfigurationOperation(),
    ),
  );

/** Deletes a portal. Success means AWS accepted the request. */
export const makeDeletePortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(deletePortalOperation()),
  );

/** Deletes a product. Success means AWS accepted the request. */
export const makeDeleteProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(deleteProductOperation()),
  );

/** Deletes an API page. Success means AWS accepted the request. */
export const makeDeleteProductApiPage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(deleteProductApiPageOperation()),
  );

/** Deletes a product page. Success means AWS accepted the request. */
export const makeDeleteProductPage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(deleteProductPageOperation()),
  );

/** Deletes the sharing policy of a product. The product is no longer shared. Success means AWS accepted the request. */
export const makeDeleteProductSharingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(deleteProductSharingPolicyOperation()),
  );

/** Disassociate one or more Managed APIs from a product. Best-effort — IDs that fail are returned in {@link DisassociateManagedApisResponse#failedItems}; IDs that succeed are omitted. Disassociating an unmapped Managed API is a no-op (not reported as failure). */
export const makeDisassociateManagedApis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(disassociateManagedApisOperation()),
  );

/** Gets full details of a single API inventory item. */
export const makeGetApiInventoryItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(getApiInventoryItemOperation()),
  );

/** Retrieves the discovery configuration for the account and region. */
export const makeGetDiscoveryConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(getDiscoveryConfigurationOperation()),
  );

/** Returns a Managed API, including its security posture findings. */
export const makeGetManagedApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(getManagedApiOperation()),
  );

/** Retrieves the organization-wide discovery configuration. Only the organization management account and registered delegated administrators may call this operation. */
export const makeGetOrganizationDiscoveryConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(
      getOrganizationDiscoveryConfigurationOperation(),
    ),
  );

/** Returns the configuration, publish status, and preview status of a portal. */
export const makeGetPortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(getPortalOperation()),
  );

/** Returns a product. To read a product shared with you by another account, supply `resourceOwnerAccountId`. */
export const makeGetProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(getProductOperation()),
  );

/** Returns an API page, including its body. */
export const makeGetProductApiPage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(getProductApiPageOperation()),
  );

/** Returns a product page, including its body. */
export const makeGetProductPage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(getProductPageOperation()),
  );

/** Returns the sharing policy of a product. */
export const makeGetProductSharingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(getProductSharingPolicyOperation()),
  );

/** Lists discovered API inventory items with filtering and pagination. This call returns one page. Use listApiInventoryItemsPages to read subsequent pages. */
export const makeListApiInventoryItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(listApiInventoryItemsOperation()),
  );

/** Lists discovery statuses for services. This call returns one page. Use listDiscoveryStatusesPages to read subsequent pages. */
export const makeListDiscoveryStatuses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(listDiscoveryStatusesOperation()),
  );

/** Lists API-security events for a single managed API, most recent first. Returns up to 20 of the most recent events (not paginated). This call returns one page. Use listManagedApiEventsPages to read subsequent pages. */
export const makeListManagedApiEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(listManagedApiEventsOperation()),
  );

/** Lists the Managed APIs in your account. This call returns one page. Use listManagedApisPages to read subsequent pages. */
export const makeListManagedApis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(listManagedApisOperation()),
  );

/** Lists the portals in your account. This call returns one page. Use listPortalsPages to read subsequent pages. */
export const makeListPortals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(listPortalsOperation()),
  );

/** Lists the API pages in a product. The results do not include page bodies. This call returns one page. Use listProductApiPagesPages to read subsequent pages. */
export const makeListProductApiPages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(listProductApiPagesOperation()),
  );

/** Lists the product pages in a product. The results do not include page bodies. This call returns one page. Use listProductPagesPages to read subsequent pages. */
export const makeListProductPages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(listProductPagesOperation()),
  );

/** Lists products you own, products shared with you, or both. This call returns one page. Use listProductsPages to read subsequent pages. */
export const makeListProducts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(listProductsOperation()),
  );

/** Lists the tags for an API Portal resource. One of the three basic tagging operations generated for Tagris integration (ListTagsForResource / TagResource / UntagResource). */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(listTagsForResourceOperation()),
  );

/** Creates or updates the discovery configuration */
export const makePutDiscoveryConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(putDiscoveryConfigurationOperation()),
  );

/** Creates or updates the organization-wide discovery configuration. This is a singleton per organization. Only the organization management account and registered delegated administrators may call this operation. */
export const makePutOrganizationDiscoveryConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(
      putOrganizationDiscoveryConfigurationOperation(),
    ),
  );

/** Creates or replaces the sharing policy of a product. The policy controls which other accounts can read the product. Success means AWS accepted the request. */
export const makePutProductSharingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(putProductSharingPolicyOperation()),
  );

/** Starts the API discovery process. Success means AWS accepted the request. */
export const makeStartDiscovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(startDiscoveryOperation()),
  );

/** Stops the running API discovery process. Success means AWS accepted the request. */
export const makeStopDiscovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(stopDiscoveryOperation()),
  );

/** Adds or updates tags on an API Portal resource. One of the three basic tagging operations generated for Tagris integration (ListTagsForResource / TagResource / UntagResource). Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(tagResourceOperation()),
  );

/** Removes tags from an API Portal resource. One of the three basic tagging operations generated for Tagris integration (ListTagsForResource / TagResource / UntagResource). tagKeys is a query string parameter: for tag-based access control (TBAC/ABAC) to work correctly, API Gateway requires the keys to be removed to be passed as a query string parameter. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(untagResourceOperation()),
  );

/** Updates a portal. Only the fields supplied in the request are changed. */
export const makeUpdatePortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(updatePortalOperation()),
  );

/** Publishes or disables a portal. The change runs asynchronously. Use GetPortal to track `publishStatus`. Success means AWS accepted the request. */
export const makeUpdatePortalPublishStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(updatePortalPublishStatusOperation()),
  );

/** Updates a product. Only the fields supplied in the request are changed. */
export const makeUpdateProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(updateProductOperation()),
  );

/** Updates an API page. Only the fields supplied in the request are changed. */
export const makeUpdateProductApiPage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(updateProductApiPageOperation()),
  );

/** Updates a product page. */
export const makeUpdateProductPage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiPortalService)(updateProductPageOperation()),
  );

/** The makeAPIPortalClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAPIPortalClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(apiPortalService);
  const bindOperationPages = aws.bindOperationPages(apiPortalService);
  const listApiInventoryItemsOperationDefinition =
    listApiInventoryItemsOperation();
  const listDiscoveryStatusesOperationDefinition =
    listDiscoveryStatusesOperation();
  const listManagedApiEventsOperationDefinition =
    listManagedApiEventsOperation();
  const listManagedApisOperationDefinition = listManagedApisOperation();
  const listPortalsOperationDefinition = listPortalsOperation();
  const listProductApiPagesOperationDefinition = listProductApiPagesOperation();
  const listProductPagesOperationDefinition = listProductPagesOperation();
  const listProductsOperationDefinition = listProductsOperation();
  return {
    /** Associate one or more Managed APIs with a product. Best-effort — IDs that fail are returned in {@link AssociateManagedApisResponse#failedItems}; IDs that succeed are omitted. Associating an already-associated Managed API is a no-op (not reported as failure). */
    associateManagedApis: bindOperation(associateManagedApisOperation()),
    /** Promote a discovered API in the API inventory into the managed API list. */
    createManagedApi: bindOperation(createManagedApiOperation()),
    /** Creates a portal that publishes documentation for the products it includes. Use UpdatePortalPublishStatus to publish it. */
    createPortal: bindOperation(createPortalOperation()),
    /** Starts building a preview of the portal's current content. Use GetPortal to check the preview status and get the preview URL. Success means AWS accepted the request. */
    createPortalPreview: bindOperation(createPortalPreviewOperation()),
    /** Creates a product. A product groups Managed APIs with their API pages and product pages so a portal can publish them together. */
    createProduct: bindOperation(createProductOperation()),
    /** Creates an API page that documents a Managed API in a product. The page content is generated asynchronously. Use `status` to track it. */
    createProductApiPage: bindOperation(createProductApiPageOperation()),
    /** Creates a product page with free-form documentation. A product can have up to 40 pages. */
    createProductPage: bindOperation(createProductPageOperation()),
    /** Deletes the discovery configuration and stops any running discovery. Success means AWS accepted the request. */
    deleteDiscoveryConfiguration: bindOperation(
      deleteDiscoveryConfigurationOperation(),
    ),
    /** Deletes a Managed API. Success means AWS accepted the request. */
    deleteManagedApi: bindOperation(deleteManagedApiOperation()),
    /** Deletes the organization-wide discovery configuration and stops any running discovery across the organization. Only the organization management account may call this operation. Success means AWS accepted the request. */
    deleteOrganizationDiscoveryConfiguration: bindOperation(
      deleteOrganizationDiscoveryConfigurationOperation(),
    ),
    /** Deletes a portal. Success means AWS accepted the request. */
    deletePortal: bindOperation(deletePortalOperation()),
    /** Deletes a product. Success means AWS accepted the request. */
    deleteProduct: bindOperation(deleteProductOperation()),
    /** Deletes an API page. Success means AWS accepted the request. */
    deleteProductApiPage: bindOperation(deleteProductApiPageOperation()),
    /** Deletes a product page. Success means AWS accepted the request. */
    deleteProductPage: bindOperation(deleteProductPageOperation()),
    /** Deletes the sharing policy of a product. The product is no longer shared. Success means AWS accepted the request. */
    deleteProductSharingPolicy: bindOperation(
      deleteProductSharingPolicyOperation(),
    ),
    /** Disassociate one or more Managed APIs from a product. Best-effort — IDs that fail are returned in {@link DisassociateManagedApisResponse#failedItems}; IDs that succeed are omitted. Disassociating an unmapped Managed API is a no-op (not reported as failure). */
    disassociateManagedApis: bindOperation(disassociateManagedApisOperation()),
    /** Gets full details of a single API inventory item. */
    getApiInventoryItem: bindOperation(getApiInventoryItemOperation()),
    /** Retrieves the discovery configuration for the account and region. */
    getDiscoveryConfiguration: bindOperation(
      getDiscoveryConfigurationOperation(),
    ),
    /** Returns a Managed API, including its security posture findings. */
    getManagedApi: bindOperation(getManagedApiOperation()),
    /** Retrieves the organization-wide discovery configuration. Only the organization management account and registered delegated administrators may call this operation. */
    getOrganizationDiscoveryConfiguration: bindOperation(
      getOrganizationDiscoveryConfigurationOperation(),
    ),
    /** Returns the configuration, publish status, and preview status of a portal. */
    getPortal: bindOperation(getPortalOperation()),
    /** Returns a product. To read a product shared with you by another account, supply `resourceOwnerAccountId`. */
    getProduct: bindOperation(getProductOperation()),
    /** Returns an API page, including its body. */
    getProductApiPage: bindOperation(getProductApiPageOperation()),
    /** Returns a product page, including its body. */
    getProductPage: bindOperation(getProductPageOperation()),
    /** Returns the sharing policy of a product. */
    getProductSharingPolicy: bindOperation(getProductSharingPolicyOperation()),
    /** Lists discovered API inventory items with filtering and pagination. This call returns one page. Use listApiInventoryItemsPages to read subsequent pages. */
    listApiInventoryItems: bindOperation(
      listApiInventoryItemsOperationDefinition,
    ),
    /** Lists discovery statuses for services. This call returns one page. Use listDiscoveryStatusesPages to read subsequent pages. */
    listDiscoveryStatuses: bindOperation(
      listDiscoveryStatusesOperationDefinition,
    ),
    /** Lists API-security events for a single managed API, most recent first. Returns up to 20 of the most recent events (not paginated). This call returns one page. Use listManagedApiEventsPages to read subsequent pages. */
    listManagedApiEvents: bindOperation(
      listManagedApiEventsOperationDefinition,
    ),
    /** Lists the Managed APIs in your account. This call returns one page. Use listManagedApisPages to read subsequent pages. */
    listManagedApis: bindOperation(listManagedApisOperationDefinition),
    /** Lists the portals in your account. This call returns one page. Use listPortalsPages to read subsequent pages. */
    listPortals: bindOperation(listPortalsOperationDefinition),
    /** Lists the API pages in a product. The results do not include page bodies. This call returns one page. Use listProductApiPagesPages to read subsequent pages. */
    listProductApiPages: bindOperation(listProductApiPagesOperationDefinition),
    /** Lists the product pages in a product. The results do not include page bodies. This call returns one page. Use listProductPagesPages to read subsequent pages. */
    listProductPages: bindOperation(listProductPagesOperationDefinition),
    /** Lists products you own, products shared with you, or both. This call returns one page. Use listProductsPages to read subsequent pages. */
    listProducts: bindOperation(listProductsOperationDefinition),
    /** Lists the tags for an API Portal resource. One of the three basic tagging operations generated for Tagris integration (ListTagsForResource / TagResource / UntagResource). */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Creates or updates the discovery configuration */
    putDiscoveryConfiguration: bindOperation(
      putDiscoveryConfigurationOperation(),
    ),
    /** Creates or updates the organization-wide discovery configuration. This is a singleton per organization. Only the organization management account and registered delegated administrators may call this operation. */
    putOrganizationDiscoveryConfiguration: bindOperation(
      putOrganizationDiscoveryConfigurationOperation(),
    ),
    /** Creates or replaces the sharing policy of a product. The policy controls which other accounts can read the product. Success means AWS accepted the request. */
    putProductSharingPolicy: bindOperation(putProductSharingPolicyOperation()),
    /** Starts the API discovery process. Success means AWS accepted the request. */
    startDiscovery: bindOperation(startDiscoveryOperation()),
    /** Stops the running API discovery process. Success means AWS accepted the request. */
    stopDiscovery: bindOperation(stopDiscoveryOperation()),
    /** Adds or updates tags on an API Portal resource. One of the three basic tagging operations generated for Tagris integration (ListTagsForResource / TagResource / UntagResource). Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from an API Portal resource. One of the three basic tagging operations generated for Tagris integration (ListTagsForResource / TagResource / UntagResource). tagKeys is a query string parameter: for tag-based access control (TBAC/ABAC) to work correctly, API Gateway requires the keys to be removed to be passed as a query string parameter. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates a portal. Only the fields supplied in the request are changed. */
    updatePortal: bindOperation(updatePortalOperation()),
    /** Publishes or disables a portal. The change runs asynchronously. Use GetPortal to track `publishStatus`. Success means AWS accepted the request. */
    updatePortalPublishStatus: bindOperation(
      updatePortalPublishStatusOperation(),
    ),
    /** Updates a product. Only the fields supplied in the request are changed. */
    updateProduct: bindOperation(updateProductOperation()),
    /** Updates an API page. Only the fields supplied in the request are changed. */
    updateProductApiPage: bindOperation(updateProductApiPageOperation()),
    /** Updates a product page. */
    updateProductPage: bindOperation(updateProductPageOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApiInventoryItemsPages: bindOperationPages(
      listApiInventoryItemsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDiscoveryStatusesPages: bindOperationPages(
      listDiscoveryStatusesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listManagedApiEventsPages: bindOperationPages(
      listManagedApiEventsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listManagedApisPages: bindOperationPages(
      listManagedApisOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPortalsPages: bindOperationPages(listPortalsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProductApiPagesPages: bindOperationPages(
      listProductApiPagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProductPagesPages: bindOperationPages(
      listProductPagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProductsPages: bindOperationPages(listProductsOperationDefinition),
  };
});
