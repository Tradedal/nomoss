import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  CancelCapacityTaskInput as Schemas_CancelCapacityTaskInput,
  CancelOrderInput as Schemas_CancelOrderInput,
  ConflictException as Schemas_ConflictException,
  CreateOrderInput as Schemas_CreateOrderInput,
  CreateOrderResponseContent as Schemas_CreateOrderResponseContent,
  CreateOutpostInput as Schemas_CreateOutpostInput,
  CreateOutpostResponseContent as Schemas_CreateOutpostResponseContent,
  CreatePrivateConnectivityConfigInput as Schemas_CreatePrivateConnectivityConfigInput,
  CreatePrivateConnectivityConfigResponseContent as Schemas_CreatePrivateConnectivityConfigResponseContent,
  CreateQuoteInput as Schemas_CreateQuoteInput,
  CreateQuoteResponseContent as Schemas_CreateQuoteResponseContent,
  CreateRenewalInput as Schemas_CreateRenewalInput,
  CreateRenewalResponseContent as Schemas_CreateRenewalResponseContent,
  CreateSiteInput as Schemas_CreateSiteInput,
  CreateSiteResponseContent as Schemas_CreateSiteResponseContent,
  DeleteOutpostInput as Schemas_DeleteOutpostInput,
  DeleteQuoteInput as Schemas_DeleteQuoteInput,
  DeleteSiteInput as Schemas_DeleteSiteInput,
  GetCapacityTaskInput as Schemas_GetCapacityTaskInput,
  GetCapacityTaskResponseContent as Schemas_GetCapacityTaskResponseContent,
  GetCatalogItemInput as Schemas_GetCatalogItemInput,
  GetCatalogItemResponseContent as Schemas_GetCatalogItemResponseContent,
  GetConnectionRequest as Schemas_GetConnectionRequest,
  GetConnectionResponseContent as Schemas_GetConnectionResponseContent,
  GetOrderInput as Schemas_GetOrderInput,
  GetOrderResponseContent as Schemas_GetOrderResponseContent,
  GetOutpostBillingInformationInput as Schemas_GetOutpostBillingInformationInput,
  GetOutpostBillingInformationResponseContent as Schemas_GetOutpostBillingInformationResponseContent,
  GetOutpostInput as Schemas_GetOutpostInput,
  GetOutpostInstanceTypesInput as Schemas_GetOutpostInstanceTypesInput,
  GetOutpostInstanceTypesResponseContent as Schemas_GetOutpostInstanceTypesResponseContent,
  GetOutpostResponseContent as Schemas_GetOutpostResponseContent,
  GetOutpostSupportedInstanceTypesInput as Schemas_GetOutpostSupportedInstanceTypesInput,
  GetOutpostSupportedInstanceTypesResponseContent as Schemas_GetOutpostSupportedInstanceTypesResponseContent,
  GetPrivateConnectivityConfigInput as Schemas_GetPrivateConnectivityConfigInput,
  GetPrivateConnectivityConfigResponseContent as Schemas_GetPrivateConnectivityConfigResponseContent,
  GetQuoteInput as Schemas_GetQuoteInput,
  GetQuoteResponseContent as Schemas_GetQuoteResponseContent,
  GetRenewalPricingInput as Schemas_GetRenewalPricingInput,
  GetRenewalPricingResponseContent as Schemas_GetRenewalPricingResponseContent,
  GetSiteAddressInput as Schemas_GetSiteAddressInput,
  GetSiteAddressResponseContent as Schemas_GetSiteAddressResponseContent,
  GetSiteInput as Schemas_GetSiteInput,
  GetSiteResponseContent as Schemas_GetSiteResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAssetInstancesInput as Schemas_ListAssetInstancesInput,
  ListAssetInstancesResponseContent as Schemas_ListAssetInstancesResponseContent,
  ListAssetsInput as Schemas_ListAssetsInput,
  ListAssetsResponseContent as Schemas_ListAssetsResponseContent,
  ListBlockingInstancesForCapacityTaskInput as Schemas_ListBlockingInstancesForCapacityTaskInput,
  ListBlockingInstancesForCapacityTaskResponseContent as Schemas_ListBlockingInstancesForCapacityTaskResponseContent,
  ListCapacityTasksInput as Schemas_ListCapacityTasksInput,
  ListCapacityTasksResponseContent as Schemas_ListCapacityTasksResponseContent,
  ListCatalogItemsInput as Schemas_ListCatalogItemsInput,
  ListCatalogItemsResponseContent as Schemas_ListCatalogItemsResponseContent,
  ListOrderableInstanceTypesInput as Schemas_ListOrderableInstanceTypesInput,
  ListOrderableInstanceTypesResponseContent as Schemas_ListOrderableInstanceTypesResponseContent,
  ListOrdersInput as Schemas_ListOrdersInput,
  ListOrdersResponseContent as Schemas_ListOrdersResponseContent,
  ListOutpostsInput as Schemas_ListOutpostsInput,
  ListOutpostsResponseContent as Schemas_ListOutpostsResponseContent,
  ListQuotesInput as Schemas_ListQuotesInput,
  ListQuotesResponseContent as Schemas_ListQuotesResponseContent,
  ListSitesInput as Schemas_ListSitesInput,
  ListSitesResponseContent as Schemas_ListSitesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartCapacityTaskInput as Schemas_StartCapacityTaskInput,
  StartCapacityTaskResponseContent as Schemas_StartCapacityTaskResponseContent,
  StartConnectionRequest as Schemas_StartConnectionRequest,
  StartConnectionResponseContent as Schemas_StartConnectionResponseContent,
  StartOutpostDecommissionInput as Schemas_StartOutpostDecommissionInput,
  StartOutpostDecommissionResponseContent as Schemas_StartOutpostDecommissionResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateOutpostInput as Schemas_UpdateOutpostInput,
  UpdateOutpostResponseContent as Schemas_UpdateOutpostResponseContent,
  UpdateQuoteInput as Schemas_UpdateQuoteInput,
  UpdateQuoteResponseContent as Schemas_UpdateQuoteResponseContent,
  UpdateSiteAddressInput as Schemas_UpdateSiteAddressInput,
  UpdateSiteAddressResponseContent as Schemas_UpdateSiteAddressResponseContent,
  UpdateSiteInput as Schemas_UpdateSiteInput,
  UpdateSiteRackPhysicalPropertiesInput as Schemas_UpdateSiteRackPhysicalPropertiesInput,
  UpdateSiteRackPhysicalPropertiesResponseContent as Schemas_UpdateSiteRackPhysicalPropertiesResponseContent,
  UpdateSiteResponseContent as Schemas_UpdateSiteResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const outpostsService: AwsServiceDefinition = {
  service: "com.amazonaws.outposts#OutpostsOlafService",
  version: "2019-12-03",
  protocol: "restJson1",
  signingName: "outposts",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://outposts.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://outposts.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://outposts.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://outposts.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://outposts.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://outposts.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://outposts-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://outposts.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://outposts-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://outposts-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://outposts-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://outposts-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://outposts-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://outposts.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://outposts.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://outposts.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://outposts.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://outposts.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://outposts.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://outposts-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://outposts-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://outposts-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://outposts-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://outposts-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://outposts-fips.{region}.api.amazonwebservices.eu",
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

const outpostsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const outpostsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const outpostsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const outpostsErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const outpostsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const outpostsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const cancelCapacityTaskOperation = () =>
  ({
    name: "CancelCapacityTask",
    method: "POST",
    path: "/outposts/:OutpostIdentifier/capacity/:CapacityTaskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelCapacityTaskInput.mapFields(
        FxStruct_pick(["OutpostIdentifier", "CapacityTaskId"]),
      ),
    },
    input: Schemas_CancelCapacityTaskInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const cancelOrderOperation = () =>
  ({
    name: "CancelOrder",
    method: "POST",
    path: "/orders/:OrderId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelOrderInput.mapFields(FxStruct_pick(["OrderId"])),
    },
    input: Schemas_CancelOrderInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const createOrderOperation = () =>
  ({
    name: "CreateOrder",
    method: "POST",
    path: "/orders",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateOrderInput.mapFields(
        FxStruct_pick([
          "LineItems",
          "OutpostIdentifier",
          "QuoteIdentifier",
          "PaymentOption",
          "QuoteOptionIdentifier",
          "PaymentTerm",
        ]),
      ),
    },
    input: Schemas_CreateOrderInput,
    output: Schemas_CreateOrderResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorServiceQuotaExceededException,
      outpostsErrorValidationException,
    ],
  }) as const;

const createOutpostOperation = () =>
  ({
    name: "CreateOutpost",
    method: "POST",
    path: "/outposts",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateOutpostInput.mapFields(
        FxStruct_pick([
          "SiteId",
          "Description",
          "AvailabilityZoneId",
          "AvailabilityZone",
          "SupportedHardwareType",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateOutpostInput,
    output: Schemas_CreateOutpostResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorServiceQuotaExceededException,
      outpostsErrorValidationException,
    ],
  }) as const;

const createPrivateConnectivityConfigOperation = () =>
  ({
    name: "CreatePrivateConnectivityConfig",
    method: "POST",
    path: "/outposts/:OutpostId/privateConnectivity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreatePrivateConnectivityConfigInput.mapFields(
        FxStruct_pick(["OutpostId"]),
      ),
      payload: Schemas_CreatePrivateConnectivityConfigInput.mapFields(
        FxStruct_pick(["VpcInformationList"]),
      ),
    },
    input: Schemas_CreatePrivateConnectivityConfigInput,
    output: Schemas_CreatePrivateConnectivityConfigResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const createQuoteOperation = () =>
  ({
    name: "CreateQuote",
    method: "POST",
    path: "/quotes",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateQuoteInput.mapFields(
        FxStruct_pick([
          "Description",
          "RequestedPaymentTerms",
          "OutpostIdentifier",
          "RequestedConstraints",
          "RequestedPaymentOptions",
          "CountryCode",
          "RequestedCapacities",
        ]),
      ),
    },
    input: Schemas_CreateQuoteInput,
    output: Schemas_CreateQuoteResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const createRenewalOperation = () =>
  ({
    name: "CreateRenewal",
    method: "POST",
    path: "/renewals",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateRenewalInput.mapFields(
        FxStruct_pick([
          "OutpostIdentifier",
          "PaymentOption",
          "PaymentTerm",
          "ClientToken",
        ]),
      ),
    },
    input: Schemas_CreateRenewalInput,
    output: Schemas_CreateRenewalResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const createSiteOperation = () =>
  ({
    name: "CreateSite",
    method: "POST",
    path: "/sites",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSiteInput.mapFields(
        FxStruct_pick([
          "RackPhysicalProperties",
          "Description",
          "ShippingAddress",
          "Notes",
          "Tags",
          "Name",
          "OperatingAddress",
        ]),
      ),
    },
    input: Schemas_CreateSiteInput,
    output: Schemas_CreateSiteResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorServiceQuotaExceededException,
      outpostsErrorValidationException,
    ],
  }) as const;

const deleteOutpostOperation = () =>
  ({
    name: "DeleteOutpost",
    method: "DELETE",
    path: "/outposts/:OutpostId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteOutpostInput.mapFields(
        FxStruct_pick(["OutpostId"]),
      ),
    },
    input: Schemas_DeleteOutpostInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const deleteQuoteOperation = () =>
  ({
    name: "DeleteQuote",
    method: "DELETE",
    path: "/quotes/:QuoteIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteQuoteInput.mapFields(
        FxStruct_pick(["QuoteIdentifier"]),
      ),
    },
    input: Schemas_DeleteQuoteInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const deleteSiteOperation = () =>
  ({
    name: "DeleteSite",
    method: "DELETE",
    path: "/sites/:SiteId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSiteInput.mapFields(FxStruct_pick(["SiteId"])),
    },
    input: Schemas_DeleteSiteInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getCapacityTaskOperation = () =>
  ({
    name: "GetCapacityTask",
    method: "GET",
    path: "/outposts/:OutpostIdentifier/capacity/:CapacityTaskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCapacityTaskInput.mapFields(
        FxStruct_pick(["OutpostIdentifier", "CapacityTaskId"]),
      ),
    },
    input: Schemas_GetCapacityTaskInput,
    output: Schemas_GetCapacityTaskResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getCatalogItemOperation = () =>
  ({
    name: "GetCatalogItem",
    method: "GET",
    path: "/catalog/item/:CatalogItemId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCatalogItemInput.mapFields(
        FxStruct_pick(["CatalogItemId"]),
      ),
    },
    input: Schemas_GetCatalogItemInput,
    output: Schemas_GetCatalogItemResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getConnectionOperation = () =>
  ({
    name: "GetConnection",
    method: "GET",
    path: "/connections/:ConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectionRequest.mapFields(
        FxStruct_pick(["ConnectionId"]),
      ),
    },
    input: Schemas_GetConnectionRequest,
    output: Schemas_GetConnectionResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getOrderOperation = () =>
  ({
    name: "GetOrder",
    method: "GET",
    path: "/orders/:OrderId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOrderInput.mapFields(FxStruct_pick(["OrderId"])),
    },
    input: Schemas_GetOrderInput,
    output: Schemas_GetOrderResponseContent,
    errors: [
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getOutpostOperation = () =>
  ({
    name: "GetOutpost",
    method: "GET",
    path: "/outposts/:OutpostId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOutpostInput.mapFields(FxStruct_pick(["OutpostId"])),
    },
    input: Schemas_GetOutpostInput,
    output: Schemas_GetOutpostResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getOutpostBillingInformationOperation = () =>
  ({
    name: "GetOutpostBillingInformation",
    method: "GET",
    path: "/outpost/:OutpostIdentifier/billing-information",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOutpostBillingInformationInput.mapFields(
        FxStruct_pick(["OutpostIdentifier"]),
      ),
      query: Schemas_GetOutpostBillingInformationInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_GetOutpostBillingInformationInput,
    output: Schemas_GetOutpostBillingInformationResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
    ],
  }) as const;

const getOutpostInstanceTypesOperation = () =>
  ({
    name: "GetOutpostInstanceTypes",
    method: "GET",
    path: "/outposts/:OutpostId/instanceTypes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOutpostInstanceTypesInput.mapFields(
        FxStruct_pick(["OutpostId"]),
      ),
      query: Schemas_GetOutpostInstanceTypesInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_GetOutpostInstanceTypesInput,
    output: Schemas_GetOutpostInstanceTypesResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getOutpostSupportedInstanceTypesOperation = () =>
  ({
    name: "GetOutpostSupportedInstanceTypes",
    method: "GET",
    path: "/outposts/:OutpostIdentifier/supportedInstanceTypes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOutpostSupportedInstanceTypesInput.mapFields(
        FxStruct_pick(["OutpostIdentifier"]),
      ),
      query: Schemas_GetOutpostSupportedInstanceTypesInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "OrderId", "AssetId"]),
      ),
    },
    input: Schemas_GetOutpostSupportedInstanceTypesInput,
    output: Schemas_GetOutpostSupportedInstanceTypesResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getPrivateConnectivityConfigOperation = () =>
  ({
    name: "GetPrivateConnectivityConfig",
    method: "GET",
    path: "/outposts/:OutpostId/privateConnectivity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPrivateConnectivityConfigInput.mapFields(
        FxStruct_pick(["OutpostId"]),
      ),
    },
    input: Schemas_GetPrivateConnectivityConfigInput,
    output: Schemas_GetPrivateConnectivityConfigResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getQuoteOperation = () =>
  ({
    name: "GetQuote",
    method: "GET",
    path: "/quotes/:QuoteIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetQuoteInput.mapFields(
        FxStruct_pick(["QuoteIdentifier"]),
      ),
    },
    input: Schemas_GetQuoteInput,
    output: Schemas_GetQuoteResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getRenewalPricingOperation = () =>
  ({
    name: "GetRenewalPricing",
    method: "GET",
    path: "/outpost/:OutpostIdentifier/renewal-pricing",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRenewalPricingInput.mapFields(
        FxStruct_pick(["OutpostIdentifier"]),
      ),
    },
    input: Schemas_GetRenewalPricingInput,
    output: Schemas_GetRenewalPricingResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getSiteOperation = () =>
  ({
    name: "GetSite",
    method: "GET",
    path: "/sites/:SiteId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSiteInput.mapFields(FxStruct_pick(["SiteId"])),
    },
    input: Schemas_GetSiteInput,
    output: Schemas_GetSiteResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const getSiteAddressOperation = () =>
  ({
    name: "GetSiteAddress",
    method: "GET",
    path: "/sites/:SiteId/address",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSiteAddressInput.mapFields(FxStruct_pick(["SiteId"])),
      query: Schemas_GetSiteAddressInput.mapFields(
        FxStruct_pick(["AddressType"]),
      ),
    },
    input: Schemas_GetSiteAddressInput,
    output: Schemas_GetSiteAddressResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const listAssetInstancesOperation = () =>
  ({
    name: "ListAssetInstances",
    method: "GET",
    path: "/outposts/:OutpostIdentifier/assetInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssetInstancesInput.mapFields(
        FxStruct_pick(["OutpostIdentifier"]),
      ),
      query: Schemas_ListAssetInstancesInput.mapFields(
        FxStruct_pick([
          "InstanceTypeFilter",
          "NextToken",
          "AwsServiceFilter",
          "AccountIdFilter",
          "MaxResults",
          "AssetIdFilter",
        ]),
      ),
    },
    input: Schemas_ListAssetInstancesInput,
    output: Schemas_ListAssetInstancesResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const listAssetsOperation = () =>
  ({
    name: "ListAssets",
    method: "GET",
    path: "/outposts/:OutpostIdentifier/assets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssetsInput.mapFields(
        FxStruct_pick(["OutpostIdentifier"]),
      ),
      query: Schemas_ListAssetsInput.mapFields(
        FxStruct_pick([
          "AssetTypeFilter",
          "NextToken",
          "MaxResults",
          "HostIdFilter",
          "StatusFilter",
        ]),
      ),
    },
    input: Schemas_ListAssetsInput,
    output: Schemas_ListAssetsResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const listBlockingInstancesForCapacityTaskOperation = () =>
  ({
    name: "ListBlockingInstancesForCapacityTask",
    method: "GET",
    path: "/outposts/:OutpostIdentifier/capacity/:CapacityTaskId/blockingInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBlockingInstancesForCapacityTaskInput.mapFields(
        FxStruct_pick(["OutpostIdentifier", "CapacityTaskId"]),
      ),
      query: Schemas_ListBlockingInstancesForCapacityTaskInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListBlockingInstancesForCapacityTaskInput,
    output: Schemas_ListBlockingInstancesForCapacityTaskResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const listCapacityTasksOperation = () =>
  ({
    name: "ListCapacityTasks",
    method: "GET",
    path: "/capacity/tasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCapacityTasksInput.mapFields(
        FxStruct_pick([
          "NextToken",
          "CapacityTaskStatusFilter",
          "MaxResults",
          "OutpostIdentifierFilter",
        ]),
      ),
    },
    input: Schemas_ListCapacityTasksInput,
    output: Schemas_ListCapacityTasksResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const listCatalogItemsOperation = () =>
  ({
    name: "ListCatalogItems",
    method: "GET",
    path: "/catalog/items",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCatalogItemsInput.mapFields(
        FxStruct_pick([
          "NextToken",
          "SupportedStorageFilter",
          "ItemClassFilter",
          "EC2FamilyFilter",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListCatalogItemsInput,
    output: Schemas_ListCatalogItemsResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const listOrderableInstanceTypesOperation = () =>
  ({
    name: "ListOrderableInstanceTypes",
    method: "GET",
    path: "/instanceTypes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOrderableInstanceTypesInput.mapFields(
        FxStruct_pick(["NextToken", "OutpostGenerationFilter", "MaxResults"]),
      ),
    },
    input: Schemas_ListOrderableInstanceTypesInput,
    output: Schemas_ListOrderableInstanceTypesResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const listOrdersOperation = () =>
  ({
    name: "ListOrders",
    method: "GET",
    path: "/list-orders",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOrdersInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "OutpostIdentifierFilter"]),
      ),
    },
    input: Schemas_ListOrdersInput,
    output: Schemas_ListOrdersResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const listOutpostsOperation = () =>
  ({
    name: "ListOutposts",
    method: "GET",
    path: "/outposts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOutpostsInput.mapFields(
        FxStruct_pick([
          "AvailabilityZoneIdFilter",
          "NextToken",
          "LifeCycleStatusFilter",
          "MaxResults",
          "AvailabilityZoneFilter",
        ]),
      ),
    },
    input: Schemas_ListOutpostsInput,
    output: Schemas_ListOutpostsResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorValidationException,
    ],
  }) as const;

const listQuotesOperation = () =>
  ({
    name: "ListQuotes",
    method: "GET",
    path: "/quotes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListQuotesInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListQuotesInput,
    output: Schemas_ListQuotesResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
    ],
  }) as const;

const listSitesOperation = () =>
  ({
    name: "ListSites",
    method: "GET",
    path: "/sites",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSitesInput.mapFields(
        FxStruct_pick([
          "NextToken",
          "OperatingAddressCountryCodeFilter",
          "OperatingAddressStateOrRegionFilter",
          "MaxResults",
          "OperatingAddressCityFilter",
        ]),
      ),
    },
    input: Schemas_ListSitesInput,
    output: Schemas_ListSitesResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const startCapacityTaskOperation = () =>
  ({
    name: "StartCapacityTask",
    method: "POST",
    path: "/outposts/:OutpostIdentifier/capacity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartCapacityTaskInput.mapFields(
        FxStruct_pick(["OutpostIdentifier"]),
      ),
      payload: Schemas_StartCapacityTaskInput.mapFields(
        FxStruct_pick([
          "InstancePools",
          "TaskActionOnBlockingInstances",
          "DryRun",
          "InstancesToExclude",
          "OrderId",
          "AssetId",
        ]),
      ),
    },
    input: Schemas_StartCapacityTaskInput,
    output: Schemas_StartCapacityTaskResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const startConnectionOperation = () =>
  ({
    name: "StartConnection",
    method: "POST",
    path: "/connections",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartConnectionRequest.mapFields(
        FxStruct_pick([
          "ClientPublicKey",
          "DeviceSerialNumber",
          "AssetId",
          "NetworkInterfaceDeviceIndex",
        ]),
      ),
    },
    input: Schemas_StartConnectionRequest,
    output: Schemas_StartConnectionResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const startOutpostDecommissionOperation = () =>
  ({
    name: "StartOutpostDecommission",
    method: "POST",
    path: "/outposts/:OutpostIdentifier/decommission",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartOutpostDecommissionInput.mapFields(
        FxStruct_pick(["OutpostIdentifier"]),
      ),
      payload: Schemas_StartOutpostDecommissionInput.mapFields(
        FxStruct_pick(["ValidateOnly"]),
      ),
    },
    input: Schemas_StartOutpostDecommissionInput,
    output: Schemas_StartOutpostDecommissionResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const updateOutpostOperation = () =>
  ({
    name: "UpdateOutpost",
    method: "PATCH",
    path: "/outposts/:OutpostId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateOutpostInput.mapFields(
        FxStruct_pick(["OutpostId"]),
      ),
      payload: Schemas_UpdateOutpostInput.mapFields(
        FxStruct_pick(["Description", "SupportedHardwareType", "Name"]),
      ),
    },
    input: Schemas_UpdateOutpostInput,
    output: Schemas_UpdateOutpostResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const updateQuoteOperation = () =>
  ({
    name: "UpdateQuote",
    method: "PATCH",
    path: "/quotes/:QuoteIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateQuoteInput.mapFields(
        FxStruct_pick(["QuoteIdentifier"]),
      ),
      payload: Schemas_UpdateQuoteInput.mapFields(
        FxStruct_pick([
          "Description",
          "RequestedPaymentTerms",
          "OutpostIdentifier",
          "RequestedConstraints",
          "RequestedPaymentOptions",
          "CountryCode",
          "RequestedCapacities",
        ]),
      ),
    },
    input: Schemas_UpdateQuoteInput,
    output: Schemas_UpdateQuoteResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const updateSiteOperation = () =>
  ({
    name: "UpdateSite",
    method: "PATCH",
    path: "/sites/:SiteId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSiteInput.mapFields(FxStruct_pick(["SiteId"])),
      payload: Schemas_UpdateSiteInput.mapFields(
        FxStruct_pick(["Description", "Notes", "Name"]),
      ),
    },
    input: Schemas_UpdateSiteInput,
    output: Schemas_UpdateSiteResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const updateSiteAddressOperation = () =>
  ({
    name: "UpdateSiteAddress",
    method: "PUT",
    path: "/sites/:SiteId/address",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSiteAddressInput.mapFields(
        FxStruct_pick(["SiteId"]),
      ),
      payload: Schemas_UpdateSiteAddressInput.mapFields(
        FxStruct_pick(["Address", "AddressType"]),
      ),
    },
    input: Schemas_UpdateSiteAddressInput,
    output: Schemas_UpdateSiteAddressResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

const updateSiteRackPhysicalPropertiesOperation = () =>
  ({
    name: "UpdateSiteRackPhysicalProperties",
    method: "PATCH",
    path: "/sites/:SiteId/rackPhysicalProperties",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSiteRackPhysicalPropertiesInput.mapFields(
        FxStruct_pick(["SiteId"]),
      ),
      payload: Schemas_UpdateSiteRackPhysicalPropertiesInput.mapFields(
        FxStruct_pick([
          "OpticalStandard",
          "PowerConnector",
          "PowerPhase",
          "UplinkGbps",
          "MaximumSupportedWeightLbs",
          "PowerDrawKva",
          "UplinkCount",
          "FiberOpticCableType",
          "PowerFeedDrop",
        ]),
      ),
    },
    input: Schemas_UpdateSiteRackPhysicalPropertiesInput,
    output: Schemas_UpdateSiteRackPhysicalPropertiesResponseContent,
    errors: [
      outpostsErrorAccessDeniedException,
      outpostsErrorConflictException,
      outpostsErrorInternalServerException,
      outpostsErrorNotFoundException,
      outpostsErrorValidationException,
    ],
  }) as const;

/** Cancels the capacity task. Success means AWS accepted the request. */
export const makeCancelCapacityTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(cancelCapacityTaskOperation()),
  );

/** Cancels the specified order for an Outpost. Success means AWS accepted the request. */
export const makeCancelOrder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(cancelOrderOperation()),
  );

/** Creates an order for an Outpost. */
export const makeCreateOrder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(createOrderOperation()),
  );

/** Creates an Outpost. */
export const makeCreateOutpost = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(createOutpostOperation()),
  );

/** Creates the private connectivity configuration for the specified Outpost. Private connectivity establishes a service link VPN connection between the Outpost and its home Amazon Web Services Region using a VPC and subnet that you specify, which allows the service link traffic to flow through your VPC and minimizes public internet exposure. */
export const makeCreatePrivateConnectivityConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(
      createPrivateConnectivityConfigOperation(),
    ),
  );

/** Creates a quote for an Outpost. A quote provides pricing and configuration options based on the requested capacity. You can optionally associate the quote with an existing Outpost or create a standalone quote by specifying only the country code and requested capacities. */
export const makeCreateQuote = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(createQuoteOperation()),
  );

/** Creates a renewal contract for the specified Outpost. */
export const makeCreateRenewal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(createRenewalOperation()),
  );

/** Creates a site for an Outpost. */
export const makeCreateSite = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(createSiteOperation()),
  );

/** Deletes the specified Outpost. Success means AWS accepted the request. */
export const makeDeleteOutpost = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(deleteOutpostOperation()),
  );

/** Deletes the specified quote. Success means AWS accepted the request. */
export const makeDeleteQuote = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(deleteQuoteOperation()),
  );

/** Deletes the specified site. Success means AWS accepted the request. */
export const makeDeleteSite = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(deleteSiteOperation()),
  );

/** Gets details of the specified capacity task. */
export const makeGetCapacityTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getCapacityTaskOperation()),
  );

/** Gets information about the specified catalog item. */
export const makeGetCatalogItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getCatalogItemOperation()),
  );

/** Amazon Web Services uses this action to install Outpost servers. */
export const makeGetConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getConnectionOperation()),
  );

/** Gets information about the specified order. */
export const makeGetOrder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getOrderOperation()),
  );

/** Gets information about the specified Outpost. */
export const makeGetOutpost = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getOutpostOperation()),
  );

/** Gets current and historical billing information about the specified Outpost. This call returns one page. Use getOutpostBillingInformationPages to read subsequent pages. */
export const makeGetOutpostBillingInformation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getOutpostBillingInformationOperation()),
  );

/** Gets the instance types for the specified Outpost. This call returns one page. Use getOutpostInstanceTypesPages to read subsequent pages. */
export const makeGetOutpostInstanceTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getOutpostInstanceTypesOperation()),
  );

/** Gets the instance types that an Outpost can support in InstanceTypeCapacity. This will generally include instance types that are not currently configured and therefore cannot be launched with the current Outpost capacity configuration. This call returns one page. Use getOutpostSupportedInstanceTypesPages to read subsequent pages. */
export const makeGetOutpostSupportedInstanceTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(
      getOutpostSupportedInstanceTypesOperation(),
    ),
  );

/** Gets the private connectivity configuration for the specified Outpost. */
export const makeGetPrivateConnectivityConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getPrivateConnectivityConfigOperation()),
  );

/** Gets information about the specified quote. */
export const makeGetQuote = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getQuoteOperation()),
  );

/** Gets all available renewal pricing options for the specified Outpost. */
export const makeGetRenewalPricing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getRenewalPricingOperation()),
  );

/** Gets information about the specified Outpost site. */
export const makeGetSite = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getSiteOperation()),
  );

/** Gets the site address of the specified site. */
export const makeGetSiteAddress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(getSiteAddressOperation()),
  );

/** A list of Amazon EC2 instances, belonging to all accounts, running on the specified Outpost. Does not include Amazon EBS or Amazon S3 instances. This call returns one page. Use listAssetInstancesPages to read subsequent pages. */
export const makeListAssetInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(listAssetInstancesOperation()),
  );

/** Lists the hardware assets for the specified Outpost. This call returns one page. Use listAssetsPages to read subsequent pages. */
export const makeListAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(listAssetsOperation()),
  );

/** A list of Amazon EC2 instances running on the Outpost and belonging to the account that initiated the capacity task. Use this list to specify the instances you cannot stop to free up capacity to run the capacity task. This call returns one page. Use listBlockingInstancesForCapacityTaskPages to read subsequent pages. */
export const makeListBlockingInstancesForCapacityTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(
      listBlockingInstancesForCapacityTaskOperation(),
    ),
  );

/** Lists the capacity tasks for your Amazon Web Services account. This call returns one page. Use listCapacityTasksPages to read subsequent pages. */
export const makeListCapacityTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(listCapacityTasksOperation()),
  );

/** Lists the items in the catalog. This call returns one page. Use listCatalogItemsPages to read subsequent pages. */
export const makeListCatalogItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(listCatalogItemsOperation()),
  );

/** Lists the instance types that can be ordered for an Outpost. You can filter the results by Outpost generation. This call returns one page. Use listOrderableInstanceTypesPages to read subsequent pages. */
export const makeListOrderableInstanceTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(listOrderableInstanceTypesOperation()),
  );

/** Lists the Outpost orders for your Amazon Web Services account. This call returns one page. Use listOrdersPages to read subsequent pages. */
export const makeListOrders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(listOrdersOperation()),
  );

/** Lists the Outposts for your Amazon Web Services account. This call returns one page. Use listOutpostsPages to read subsequent pages. */
export const makeListOutposts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(listOutpostsOperation()),
  );

/** Lists the quotes for your Amazon Web Services account. This call returns one page. Use listQuotesPages to read subsequent pages. */
export const makeListQuotes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(listQuotesOperation()),
  );

/** Lists the Outpost sites for your Amazon Web Services account. Use filters to return specific results. This call returns one page. Use listSitesPages to read subsequent pages. */
export const makeListSites = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(listSitesOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(listTagsForResourceOperation()),
  );

/** Starts the specified capacity task. You can have one active capacity task for each order and each Outpost. */
export const makeStartCapacityTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(startCapacityTaskOperation()),
  );

/** Amazon Web Services uses this action to install Outpost servers. */
export const makeStartConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(startConnectionOperation()),
  );

/** Starts the decommission process to return the Outposts racks or servers. */
export const makeStartOutpostDecommission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(startOutpostDecommissionOperation()),
  );

/** Adds tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(tagResourceOperation()),
  );

/** Removes tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(untagResourceOperation()),
  );

/** Updates an Outpost. */
export const makeUpdateOutpost = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(updateOutpostOperation()),
  );

/** Updates the specified quote. You can modify the requested capacities, constraints, payment options, payment terms, or Outpost association. */
export const makeUpdateQuote = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(updateQuoteOperation()),
  );

/** Updates the specified site. */
export const makeUpdateSite = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(updateSiteOperation()),
  );

/** Updates the address of the specified site. */
export const makeUpdateSiteAddress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(updateSiteAddressOperation()),
  );

/** Update the physical and logistical details for a rack at a site. For more information about hardware requirements for racks, see Network readiness checklist in the Amazon Web Services Outposts User Guide. */
export const makeUpdateSiteRackPhysicalProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(outpostsService)(
      updateSiteRackPhysicalPropertiesOperation(),
    ),
  );

/** The makeOutpostsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeOutpostsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(outpostsService);
    const bindOperationPages = aws.bindOperationPages(outpostsService);
    const getOutpostBillingInformationOperationDefinition =
      getOutpostBillingInformationOperation();
    const getOutpostInstanceTypesOperationDefinition =
      getOutpostInstanceTypesOperation();
    const getOutpostSupportedInstanceTypesOperationDefinition =
      getOutpostSupportedInstanceTypesOperation();
    const listAssetInstancesOperationDefinition = listAssetInstancesOperation();
    const listAssetsOperationDefinition = listAssetsOperation();
    const listBlockingInstancesForCapacityTaskOperationDefinition =
      listBlockingInstancesForCapacityTaskOperation();
    const listCapacityTasksOperationDefinition = listCapacityTasksOperation();
    const listCatalogItemsOperationDefinition = listCatalogItemsOperation();
    const listOrderableInstanceTypesOperationDefinition =
      listOrderableInstanceTypesOperation();
    const listOrdersOperationDefinition = listOrdersOperation();
    const listOutpostsOperationDefinition = listOutpostsOperation();
    const listQuotesOperationDefinition = listQuotesOperation();
    const listSitesOperationDefinition = listSitesOperation();
    return {
      /** Cancels the capacity task. Success means AWS accepted the request. */
      cancelCapacityTask: bindOperation(cancelCapacityTaskOperation()),
      /** Cancels the specified order for an Outpost. Success means AWS accepted the request. */
      cancelOrder: bindOperation(cancelOrderOperation()),
      /** Creates an order for an Outpost. */
      createOrder: bindOperation(createOrderOperation()),
      /** Creates an Outpost. */
      createOutpost: bindOperation(createOutpostOperation()),
      /** Creates the private connectivity configuration for the specified Outpost. Private connectivity establishes a service link VPN connection between the Outpost and its home Amazon Web Services Region using a VPC and subnet that you specify, which allows the service link traffic to flow through your VPC and minimizes public internet exposure. */
      createPrivateConnectivityConfig: bindOperation(
        createPrivateConnectivityConfigOperation(),
      ),
      /** Creates a quote for an Outpost. A quote provides pricing and configuration options based on the requested capacity. You can optionally associate the quote with an existing Outpost or create a standalone quote by specifying only the country code and requested capacities. */
      createQuote: bindOperation(createQuoteOperation()),
      /** Creates a renewal contract for the specified Outpost. */
      createRenewal: bindOperation(createRenewalOperation()),
      /** Creates a site for an Outpost. */
      createSite: bindOperation(createSiteOperation()),
      /** Deletes the specified Outpost. Success means AWS accepted the request. */
      deleteOutpost: bindOperation(deleteOutpostOperation()),
      /** Deletes the specified quote. Success means AWS accepted the request. */
      deleteQuote: bindOperation(deleteQuoteOperation()),
      /** Deletes the specified site. Success means AWS accepted the request. */
      deleteSite: bindOperation(deleteSiteOperation()),
      /** Gets details of the specified capacity task. */
      getCapacityTask: bindOperation(getCapacityTaskOperation()),
      /** Gets information about the specified catalog item. */
      getCatalogItem: bindOperation(getCatalogItemOperation()),
      /** Amazon Web Services uses this action to install Outpost servers. */
      getConnection: bindOperation(getConnectionOperation()),
      /** Gets information about the specified order. */
      getOrder: bindOperation(getOrderOperation()),
      /** Gets information about the specified Outpost. */
      getOutpost: bindOperation(getOutpostOperation()),
      /** Gets current and historical billing information about the specified Outpost. This call returns one page. Use getOutpostBillingInformationPages to read subsequent pages. */
      getOutpostBillingInformation: bindOperation(
        getOutpostBillingInformationOperationDefinition,
      ),
      /** Gets the instance types for the specified Outpost. This call returns one page. Use getOutpostInstanceTypesPages to read subsequent pages. */
      getOutpostInstanceTypes: bindOperation(
        getOutpostInstanceTypesOperationDefinition,
      ),
      /** Gets the instance types that an Outpost can support in InstanceTypeCapacity. This will generally include instance types that are not currently configured and therefore cannot be launched with the current Outpost capacity configuration. This call returns one page. Use getOutpostSupportedInstanceTypesPages to read subsequent pages. */
      getOutpostSupportedInstanceTypes: bindOperation(
        getOutpostSupportedInstanceTypesOperationDefinition,
      ),
      /** Gets the private connectivity configuration for the specified Outpost. */
      getPrivateConnectivityConfig: bindOperation(
        getPrivateConnectivityConfigOperation(),
      ),
      /** Gets information about the specified quote. */
      getQuote: bindOperation(getQuoteOperation()),
      /** Gets all available renewal pricing options for the specified Outpost. */
      getRenewalPricing: bindOperation(getRenewalPricingOperation()),
      /** Gets information about the specified Outpost site. */
      getSite: bindOperation(getSiteOperation()),
      /** Gets the site address of the specified site. */
      getSiteAddress: bindOperation(getSiteAddressOperation()),
      /** A list of Amazon EC2 instances, belonging to all accounts, running on the specified Outpost. Does not include Amazon EBS or Amazon S3 instances. This call returns one page. Use listAssetInstancesPages to read subsequent pages. */
      listAssetInstances: bindOperation(listAssetInstancesOperationDefinition),
      /** Lists the hardware assets for the specified Outpost. This call returns one page. Use listAssetsPages to read subsequent pages. */
      listAssets: bindOperation(listAssetsOperationDefinition),
      /** A list of Amazon EC2 instances running on the Outpost and belonging to the account that initiated the capacity task. Use this list to specify the instances you cannot stop to free up capacity to run the capacity task. This call returns one page. Use listBlockingInstancesForCapacityTaskPages to read subsequent pages. */
      listBlockingInstancesForCapacityTask: bindOperation(
        listBlockingInstancesForCapacityTaskOperationDefinition,
      ),
      /** Lists the capacity tasks for your Amazon Web Services account. This call returns one page. Use listCapacityTasksPages to read subsequent pages. */
      listCapacityTasks: bindOperation(listCapacityTasksOperationDefinition),
      /** Lists the items in the catalog. This call returns one page. Use listCatalogItemsPages to read subsequent pages. */
      listCatalogItems: bindOperation(listCatalogItemsOperationDefinition),
      /** Lists the instance types that can be ordered for an Outpost. You can filter the results by Outpost generation. This call returns one page. Use listOrderableInstanceTypesPages to read subsequent pages. */
      listOrderableInstanceTypes: bindOperation(
        listOrderableInstanceTypesOperationDefinition,
      ),
      /** Lists the Outpost orders for your Amazon Web Services account. This call returns one page. Use listOrdersPages to read subsequent pages. */
      listOrders: bindOperation(listOrdersOperationDefinition),
      /** Lists the Outposts for your Amazon Web Services account. This call returns one page. Use listOutpostsPages to read subsequent pages. */
      listOutposts: bindOperation(listOutpostsOperationDefinition),
      /** Lists the quotes for your Amazon Web Services account. This call returns one page. Use listQuotesPages to read subsequent pages. */
      listQuotes: bindOperation(listQuotesOperationDefinition),
      /** Lists the Outpost sites for your Amazon Web Services account. Use filters to return specific results. This call returns one page. Use listSitesPages to read subsequent pages. */
      listSites: bindOperation(listSitesOperationDefinition),
      /** Lists the tags for the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts the specified capacity task. You can have one active capacity task for each order and each Outpost. */
      startCapacityTask: bindOperation(startCapacityTaskOperation()),
      /** Amazon Web Services uses this action to install Outpost servers. */
      startConnection: bindOperation(startConnectionOperation()),
      /** Starts the decommission process to return the Outposts racks or servers. */
      startOutpostDecommission: bindOperation(
        startOutpostDecommissionOperation(),
      ),
      /** Adds tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an Outpost. */
      updateOutpost: bindOperation(updateOutpostOperation()),
      /** Updates the specified quote. You can modify the requested capacities, constraints, payment options, payment terms, or Outpost association. */
      updateQuote: bindOperation(updateQuoteOperation()),
      /** Updates the specified site. */
      updateSite: bindOperation(updateSiteOperation()),
      /** Updates the address of the specified site. */
      updateSiteAddress: bindOperation(updateSiteAddressOperation()),
      /** Update the physical and logistical details for a rack at a site. For more information about hardware requirements for racks, see Network readiness checklist in the Amazon Web Services Outposts User Guide. */
      updateSiteRackPhysicalProperties: bindOperation(
        updateSiteRackPhysicalPropertiesOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getOutpostBillingInformationPages: bindOperationPages(
        getOutpostBillingInformationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getOutpostInstanceTypesPages: bindOperationPages(
        getOutpostInstanceTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getOutpostSupportedInstanceTypesPages: bindOperationPages(
        getOutpostSupportedInstanceTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetInstancesPages: bindOperationPages(
        listAssetInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetsPages: bindOperationPages(listAssetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBlockingInstancesForCapacityTaskPages: bindOperationPages(
        listBlockingInstancesForCapacityTaskOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCapacityTasksPages: bindOperationPages(
        listCapacityTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCatalogItemsPages: bindOperationPages(
        listCatalogItemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrderableInstanceTypesPages: bindOperationPages(
        listOrderableInstanceTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrdersPages: bindOperationPages(listOrdersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOutpostsPages: bindOperationPages(listOutpostsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQuotesPages: bindOperationPages(listQuotesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSitesPages: bindOperationPages(listSitesOperationDefinition),
    };
  },
);
