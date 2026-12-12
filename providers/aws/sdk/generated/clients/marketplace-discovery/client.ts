import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  GetListingInput as Schemas_GetListingInput,
  GetListingResponseContent as Schemas_GetListingResponseContent,
  GetOfferInput as Schemas_GetOfferInput,
  GetOfferResponseContent as Schemas_GetOfferResponseContent,
  GetOfferSetInput as Schemas_GetOfferSetInput,
  GetOfferSetResponseContent as Schemas_GetOfferSetResponseContent,
  GetOfferTermsInput as Schemas_GetOfferTermsInput,
  GetOfferTermsResponseContent as Schemas_GetOfferTermsResponseContent,
  GetProductInput as Schemas_GetProductInput,
  GetProductResponseContent as Schemas_GetProductResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListFulfillmentOptionsInput as Schemas_ListFulfillmentOptionsInput,
  ListFulfillmentOptionsResponseContent as Schemas_ListFulfillmentOptionsResponseContent,
  ListPurchaseOptionsInput as Schemas_ListPurchaseOptionsInput,
  ListPurchaseOptionsResponseContent as Schemas_ListPurchaseOptionsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchFacetsInput as Schemas_SearchFacetsInput,
  SearchFacetsResponseContent as Schemas_SearchFacetsResponseContent,
  SearchListingsInput as Schemas_SearchListingsInput,
  SearchListingsResponseContent as Schemas_SearchListingsResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const marketplaceDiscoveryService: AwsServiceDefinition = {
  service: "com.amazonaws.marketplacediscovery#AWSMarketplaceDiscovery",
  version: "2026-02-05",
  protocol: "restJson1",
  signingName: "aws-marketplace",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://discovery-marketplace.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://discovery-marketplace.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://discovery-marketplace.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://discovery-marketplace.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://discovery-marketplace.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://discovery-marketplace.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://discovery-marketplace-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://discovery-marketplace-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://discovery-marketplace-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://discovery-marketplace-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://discovery-marketplace-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://discovery-marketplace-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const marketplaceDiscoveryErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const marketplaceDiscoveryErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const marketplaceDiscoveryErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const marketplaceDiscoveryErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const marketplaceDiscoveryErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const getListingOperation = () =>
  ({
    name: "GetListing",
    method: "POST",
    path: "/2026-02-05/getListing",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetListingInput.mapFields(
        FxStruct_pick(["listingId", "locale"]),
      ),
    },
    input: Schemas_GetListingInput,
    output: Schemas_GetListingResponseContent,
    errors: [
      marketplaceDiscoveryErrorResourceNotFoundException,
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const getOfferOperation = () =>
  ({
    name: "GetOffer",
    method: "POST",
    path: "/2026-02-05/getOffer",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetOfferInput.mapFields(
        FxStruct_pick(["offerId", "locale"]),
      ),
    },
    input: Schemas_GetOfferInput,
    output: Schemas_GetOfferResponseContent,
    errors: [
      marketplaceDiscoveryErrorResourceNotFoundException,
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const getOfferSetOperation = () =>
  ({
    name: "GetOfferSet",
    method: "POST",
    path: "/2026-02-05/getOfferSet",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetOfferSetInput.mapFields(
        FxStruct_pick(["offerSetId", "locale"]),
      ),
    },
    input: Schemas_GetOfferSetInput,
    output: Schemas_GetOfferSetResponseContent,
    errors: [
      marketplaceDiscoveryErrorResourceNotFoundException,
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const getOfferTermsOperation = () =>
  ({
    name: "GetOfferTerms",
    method: "POST",
    path: "/2026-02-05/getOfferTerms",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetOfferTermsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "offerId", "locale"]),
      ),
    },
    input: Schemas_GetOfferTermsInput,
    output: Schemas_GetOfferTermsResponseContent,
    errors: [
      marketplaceDiscoveryErrorResourceNotFoundException,
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const getProductOperation = () =>
  ({
    name: "GetProduct",
    method: "POST",
    path: "/2026-02-05/getProduct",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetProductInput.mapFields(
        FxStruct_pick(["productId", "locale"]),
      ),
    },
    input: Schemas_GetProductInput,
    output: Schemas_GetProductResponseContent,
    errors: [
      marketplaceDiscoveryErrorResourceNotFoundException,
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const listFulfillmentOptionsOperation = () =>
  ({
    name: "ListFulfillmentOptions",
    method: "POST",
    path: "/2026-02-05/listFulfillmentOptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListFulfillmentOptionsInput.mapFields(
        FxStruct_pick(["productId", "maxResults", "nextToken", "locale"]),
      ),
    },
    input: Schemas_ListFulfillmentOptionsInput,
    output: Schemas_ListFulfillmentOptionsResponseContent,
    errors: [
      marketplaceDiscoveryErrorResourceNotFoundException,
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const listPurchaseOptionsOperation = () =>
  ({
    name: "ListPurchaseOptions",
    method: "POST",
    path: "/2026-02-05/listPurchaseOptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListPurchaseOptionsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters", "locale"]),
      ),
    },
    input: Schemas_ListPurchaseOptionsInput,
    output: Schemas_ListPurchaseOptionsResponseContent,
    errors: [
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const searchFacetsOperation = () =>
  ({
    name: "SearchFacets",
    method: "POST",
    path: "/2026-02-05/searchFacets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchFacetsInput.mapFields(
        FxStruct_pick([
          "searchText",
          "nextToken",
          "facetTypes",
          "filters",
          "locale",
        ]),
      ),
    },
    input: Schemas_SearchFacetsInput,
    output: Schemas_SearchFacetsResponseContent,
    errors: [
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const searchListingsOperation = () =>
  ({
    name: "SearchListings",
    method: "POST",
    path: "/2026-02-05/searchListings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchListingsInput.mapFields(
        FxStruct_pick([
          "searchText",
          "maxResults",
          "nextToken",
          "sortOrder",
          "sortBy",
          "filters",
          "locale",
        ]),
      ),
    },
    input: Schemas_SearchListingsInput,
    output: Schemas_SearchListingsResponseContent,
    errors: [
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

/** Provides details about a listing, such as descriptions, badges, categories, pricing model summaries, reviews, and associated products and offers. */
export const makeGetListing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(getListingOperation()),
  );

/** Provides details about an offer, such as the pricing model, seller of record, availability dates, badges, and associated products. */
export const makeGetOffer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(getOfferOperation()),
  );

/** Provides details about an offer set, which is a bundle of offers across multiple products. Includes the seller, availability dates, buyer notes, and associated product-offer pairs. */
export const makeGetOfferSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(getOfferSetOperation()),
  );

/** Returns the terms attached to an offer, such as pricing terms (usage-based, contract, BYOL, free trial), legal terms, payment schedules, validity terms, support terms, and renewal terms. This call returns one page. Use getOfferTermsPages to read subsequent pages. */
export const makeGetOfferTerms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(getOfferTermsOperation()),
  );

/** Provides details about a product, such as descriptions, highlights, categories, fulfillment option summaries, promotional media, and seller engagement options. */
export const makeGetProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(getProductOperation()),
  );

/** Returns the fulfillment options available for a product, including deployment details such as version information, operating systems, usage instructions, and release notes. This call returns one page. Use listFulfillmentOptionsPages to read subsequent pages. */
export const makeListFulfillmentOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(
      listFulfillmentOptionsOperation(),
    ),
  );

/** Returns the purchase options (offers and offer sets) available to the buyer. You can filter results by product, seller, purchase option type, visibility scope, and availability status. This call returns one page. Use listPurchaseOptionsPages to read subsequent pages. */
export const makeListPurchaseOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(
      listPurchaseOptionsOperation(),
    ),
  );

/** Returns available facet values for filtering listings, such as categories, pricing models, fulfillment option types, publishers, and customer ratings. Each facet value includes a count of matching listings. This call returns one page. Use searchFacetsPages to read subsequent pages. */
export const makeSearchFacets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(searchFacetsOperation()),
  );

/** Returns a list of product listings based on search criteria and filters. You can search by keyword, filter by category, pricing model, fulfillment type, and other attributes, and sort results by relevance or customer rating. This call returns one page. Use searchListingsPages to read subsequent pages. */
export const makeSearchListings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(searchListingsOperation()),
  );

/** The makeMarketplaceDiscoveryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceDiscoveryClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(marketplaceDiscoveryService);
    const bindOperationPages = aws.bindOperationPages(
      marketplaceDiscoveryService,
    );
    const getOfferTermsOperationDefinition = getOfferTermsOperation();
    const listFulfillmentOptionsOperationDefinition =
      listFulfillmentOptionsOperation();
    const listPurchaseOptionsOperationDefinition =
      listPurchaseOptionsOperation();
    const searchFacetsOperationDefinition = searchFacetsOperation();
    const searchListingsOperationDefinition = searchListingsOperation();
    return {
      /** Provides details about a listing, such as descriptions, badges, categories, pricing model summaries, reviews, and associated products and offers. */
      getListing: bindOperation(getListingOperation()),
      /** Provides details about an offer, such as the pricing model, seller of record, availability dates, badges, and associated products. */
      getOffer: bindOperation(getOfferOperation()),
      /** Provides details about an offer set, which is a bundle of offers across multiple products. Includes the seller, availability dates, buyer notes, and associated product-offer pairs. */
      getOfferSet: bindOperation(getOfferSetOperation()),
      /** Returns the terms attached to an offer, such as pricing terms (usage-based, contract, BYOL, free trial), legal terms, payment schedules, validity terms, support terms, and renewal terms. This call returns one page. Use getOfferTermsPages to read subsequent pages. */
      getOfferTerms: bindOperation(getOfferTermsOperationDefinition),
      /** Provides details about a product, such as descriptions, highlights, categories, fulfillment option summaries, promotional media, and seller engagement options. */
      getProduct: bindOperation(getProductOperation()),
      /** Returns the fulfillment options available for a product, including deployment details such as version information, operating systems, usage instructions, and release notes. This call returns one page. Use listFulfillmentOptionsPages to read subsequent pages. */
      listFulfillmentOptions: bindOperation(
        listFulfillmentOptionsOperationDefinition,
      ),
      /** Returns the purchase options (offers and offer sets) available to the buyer. You can filter results by product, seller, purchase option type, visibility scope, and availability status. This call returns one page. Use listPurchaseOptionsPages to read subsequent pages. */
      listPurchaseOptions: bindOperation(
        listPurchaseOptionsOperationDefinition,
      ),
      /** Returns available facet values for filtering listings, such as categories, pricing models, fulfillment option types, publishers, and customer ratings. Each facet value includes a count of matching listings. This call returns one page. Use searchFacetsPages to read subsequent pages. */
      searchFacets: bindOperation(searchFacetsOperationDefinition),
      /** Returns a list of product listings based on search criteria and filters. You can search by keyword, filter by category, pricing model, fulfillment type, and other attributes, and sort results by relevance or customer rating. This call returns one page. Use searchListingsPages to read subsequent pages. */
      searchListings: bindOperation(searchListingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getOfferTermsPages: bindOperationPages(getOfferTermsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFulfillmentOptionsPages: bindOperationPages(
        listFulfillmentOptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPurchaseOptionsPages: bindOperationPages(
        listPurchaseOptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchFacetsPages: bindOperationPages(searchFacetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchListingsPages: bindOperationPages(
        searchListingsOperationDefinition,
      ),
    };
  },
);
