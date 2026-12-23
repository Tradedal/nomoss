import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  BatchGetOfferInput,
  BatchGetOfferResponseContent,
  BatchGetProductInput,
  BatchGetProductResponseContent,
  GetListingInput,
  GetListingResponseContent,
  GetOfferInput,
  GetOfferResponseContent,
  GetOfferSetInput,
  GetOfferSetResponseContent,
  GetOfferTermsInput,
  GetOfferTermsResponseContent,
  GetPrincipalOfferInput,
  GetPrincipalOfferResponseContent,
  GetPrincipalOfferTermsInput,
  GetPrincipalOfferTermsResponseContent,
  GetProductInput,
  GetProductResponseContent,
  InternalServerException,
  ListFulfillmentOptionsInput,
  ListFulfillmentOptionsResponseContent,
  ListListingAttributesInput,
  ListListingAttributesResponseContent,
  ListPurchaseOptionsInput,
  ListPurchaseOptionsResponseContent,
  ResourceNotFoundException,
  SearchFacetsInput,
  SearchFacetsResponseContent,
  SearchListingsInput,
  SearchListingsResponseContent,
  ThrottlingException,
  ValidationException,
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

const marketplaceDiscoveryErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const marketplaceDiscoveryErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const marketplaceDiscoveryErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const marketplaceDiscoveryErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const marketplaceDiscoveryErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const batchGetOfferOperation = () =>
  ({
    name: "BatchGetOffer",
    method: "POST",
    path: "/2026-02-05/batchGetOffer",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetOfferInput.mapFields(pick(["requests"])),
    },
    input: BatchGetOfferInput,
    output: BatchGetOfferResponseContent,
    errors: [
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const batchGetProductOperation = () =>
  ({
    name: "BatchGetProduct",
    method: "POST",
    path: "/2026-02-05/batchGetProduct",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetProductInput.mapFields(pick(["requests"])),
    },
    input: BatchGetProductInput,
    output: BatchGetProductResponseContent,
    errors: [
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const getListingOperation = () =>
  ({
    name: "GetListing",
    method: "POST",
    path: "/2026-02-05/getListing",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetListingInput.mapFields(pick(["listingId", "locale"])),
    },
    input: GetListingInput,
    output: GetListingResponseContent,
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
      payload: GetOfferInput.mapFields(pick(["offerId", "locale"])),
    },
    input: GetOfferInput,
    output: GetOfferResponseContent,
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
      payload: GetOfferSetInput.mapFields(pick(["offerSetId", "locale"])),
    },
    input: GetOfferSetInput,
    output: GetOfferSetResponseContent,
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
      payload: GetOfferTermsInput.mapFields(
        pick(["maxResults", "nextToken", "offerId", "locale"]),
      ),
    },
    input: GetOfferTermsInput,
    output: GetOfferTermsResponseContent,
    errors: [
      marketplaceDiscoveryErrorResourceNotFoundException,
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const getPrincipalOfferOperation = () =>
  ({
    name: "GetPrincipalOffer",
    method: "POST",
    path: "/2026-02-05/getPrincipalOffer",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetPrincipalOfferInput.mapFields(
        pick(["principalOfferId", "locale"]),
      ),
    },
    input: GetPrincipalOfferInput,
    output: GetPrincipalOfferResponseContent,
    errors: [
      marketplaceDiscoveryErrorResourceNotFoundException,
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const getPrincipalOfferTermsOperation = () =>
  ({
    name: "GetPrincipalOfferTerms",
    method: "POST",
    path: "/2026-02-05/getPrincipalOfferTerms",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetPrincipalOfferTermsInput.mapFields(
        pick(["maxResults", "nextToken", "principalOfferId", "locale"]),
      ),
    },
    input: GetPrincipalOfferTermsInput,
    output: GetPrincipalOfferTermsResponseContent,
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
      payload: GetProductInput.mapFields(pick(["productId", "locale"])),
    },
    input: GetProductInput,
    output: GetProductResponseContent,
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
      payload: ListFulfillmentOptionsInput.mapFields(
        pick(["productId", "maxResults", "nextToken", "locale"]),
      ),
    },
    input: ListFulfillmentOptionsInput,
    output: ListFulfillmentOptionsResponseContent,
    errors: [
      marketplaceDiscoveryErrorResourceNotFoundException,
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

const listListingAttributesOperation = () =>
  ({
    name: "ListListingAttributes",
    method: "POST",
    path: "/2026-02-05/listListingAttributes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListListingAttributesInput.mapFields(
        pick([
          "attributeTypes",
          "maxResults",
          "nextToken",
          "listingId",
          "locale",
        ]),
      ),
    },
    input: ListListingAttributesInput,
    output: ListListingAttributesResponseContent,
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
      payload: ListPurchaseOptionsInput.mapFields(
        pick(["maxResults", "nextToken", "filters", "locale"]),
      ),
    },
    input: ListPurchaseOptionsInput,
    output: ListPurchaseOptionsResponseContent,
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
      payload: SearchFacetsInput.mapFields(
        pick(["searchText", "nextToken", "facetTypes", "filters", "locale"]),
      ),
    },
    input: SearchFacetsInput,
    output: SearchFacetsResponseContent,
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
      payload: SearchListingsInput.mapFields(
        pick([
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
    input: SearchListingsInput,
    output: SearchListingsResponseContent,
    errors: [
      marketplaceDiscoveryErrorAccessDeniedException,
      marketplaceDiscoveryErrorInternalServerException,
      marketplaceDiscoveryErrorThrottlingException,
      marketplaceDiscoveryErrorValidationException,
    ],
  }) as const;

/** Retrieves multiple offers in one call. The operation returns partial results: the offers that were found are in offers, and failures for individual offer IDs are in errors. An empty errors list means that every requested offer was returned. */
export const makeBatchGetOffer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(batchGetOfferOperation()),
  );

/** Retrieves multiple products in one call. The operation returns partial results: the products that were found are in products, and failures for individual product IDs are in errors. An empty errors list means that every requested product was returned. */
export const makeBatchGetProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(batchGetProductOperation()),
  );

/** Provides details about a listing, such as descriptions, badges, categories, pricing model summaries, reviews, and associated products and offers. */
export const makeGetListing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(getListingOperation()),
  );

/** Provides details about an offer, such as the pricing model, seller of record, availability dates, badges, and associated products. */
export const makeGetOffer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(getOfferOperation()),
  );

/** Provides details about an offer set, which is a bundle of offers across multiple products. Includes the seller, availability dates, buyer notes, and associated product-offer pairs. */
export const makeGetOfferSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(getOfferSetOperation()),
  );

/** Retrieves the terms attached to an offer, such as pricing terms (usage-based, contract, Bring Your Own License (BYOL), free trial), legal terms, payment schedules, validity terms, support terms, and renewal terms. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use getOfferTermsPages to read subsequent pages. */
export const makeGetOfferTerms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(getOfferTermsOperation()),
  );

/** Provides details about a principal offer, such as the seller of record, availability dates, and badges. */
export const makeGetPrincipalOffer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(
      getPrincipalOfferOperation(),
    ),
  );

/** Retrieves the terms attached to a principal offer, such as discount pricing terms, validity terms, and legal terms. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use getPrincipalOfferTermsPages to read subsequent pages. */
export const makeGetPrincipalOfferTerms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(
      getPrincipalOfferTermsOperation(),
    ),
  );

/** Provides details about a product, such as descriptions, highlights, categories, fulfillment option summaries, promotional media, and seller engagement options. */
export const makeGetProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(getProductOperation()),
  );

/** Retrieves the fulfillment options available for a product, including deployment details such as version information, operating systems, usage instructions, and release notes. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use listFulfillmentOptionsPages to read subsequent pages. */
export const makeListFulfillmentOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(
      listFulfillmentOptionsOperation(),
    ),
  );

/** Retrieves the requested attributes for a listing, including case studies and trust center information. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use listListingAttributesPages to read subsequent pages. */
export const makeListListingAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(
      listListingAttributesOperation(),
    ),
  );

/** Retrieves the purchase options (offers, offer sets, and principal offers) available to you. You can filter results by product, seller, purchase option type, visibility scope, and availability status. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use listPurchaseOptionsPages to read subsequent pages. */
export const makeListPurchaseOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(
      listPurchaseOptionsOperation(),
    ),
  );

/** Retrieves the available facet values for filtering listings, such as categories, pricing models, fulfillment option types, publishers, and customer ratings. Each facet value includes a count of matching listings. This call returns one page. Use searchFacetsPages to read subsequent pages. */
export const makeSearchFacets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(searchFacetsOperation()),
  );

/** Searches for listings that match your search criteria and filters. You can search by keyword, filter by category, pricing model, fulfillment type, and other attributes, and sort results by relevance or customer rating. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use searchListingsPages to read subsequent pages. */
export const makeSearchListings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDiscoveryService)(searchListingsOperation()),
  );

/** The makeMarketplaceDiscoveryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceDiscoveryClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(marketplaceDiscoveryService);
    const bindOperationPages = aws.bindOperationPages(
      marketplaceDiscoveryService,
    );
    const getOfferTermsOperationDefinition = getOfferTermsOperation();
    const getPrincipalOfferTermsOperationDefinition =
      getPrincipalOfferTermsOperation();
    const listFulfillmentOptionsOperationDefinition =
      listFulfillmentOptionsOperation();
    const listListingAttributesOperationDefinition =
      listListingAttributesOperation();
    const listPurchaseOptionsOperationDefinition =
      listPurchaseOptionsOperation();
    const searchFacetsOperationDefinition = searchFacetsOperation();
    const searchListingsOperationDefinition = searchListingsOperation();
    return {
      /** Retrieves multiple offers in one call. The operation returns partial results: the offers that were found are in offers, and failures for individual offer IDs are in errors. An empty errors list means that every requested offer was returned. */
      batchGetOffer: bindOperation(batchGetOfferOperation()),
      /** Retrieves multiple products in one call. The operation returns partial results: the products that were found are in products, and failures for individual product IDs are in errors. An empty errors list means that every requested product was returned. */
      batchGetProduct: bindOperation(batchGetProductOperation()),
      /** Provides details about a listing, such as descriptions, badges, categories, pricing model summaries, reviews, and associated products and offers. */
      getListing: bindOperation(getListingOperation()),
      /** Provides details about an offer, such as the pricing model, seller of record, availability dates, badges, and associated products. */
      getOffer: bindOperation(getOfferOperation()),
      /** Provides details about an offer set, which is a bundle of offers across multiple products. Includes the seller, availability dates, buyer notes, and associated product-offer pairs. */
      getOfferSet: bindOperation(getOfferSetOperation()),
      /** Retrieves the terms attached to an offer, such as pricing terms (usage-based, contract, Bring Your Own License (BYOL), free trial), legal terms, payment schedules, validity terms, support terms, and renewal terms. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use getOfferTermsPages to read subsequent pages. */
      getOfferTerms: bindOperation(getOfferTermsOperationDefinition),
      /** Provides details about a principal offer, such as the seller of record, availability dates, and badges. */
      getPrincipalOffer: bindOperation(getPrincipalOfferOperation()),
      /** Retrieves the terms attached to a principal offer, such as discount pricing terms, validity terms, and legal terms. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use getPrincipalOfferTermsPages to read subsequent pages. */
      getPrincipalOfferTerms: bindOperation(
        getPrincipalOfferTermsOperationDefinition,
      ),
      /** Provides details about a product, such as descriptions, highlights, categories, fulfillment option summaries, promotional media, and seller engagement options. */
      getProduct: bindOperation(getProductOperation()),
      /** Retrieves the fulfillment options available for a product, including deployment details such as version information, operating systems, usage instructions, and release notes. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use listFulfillmentOptionsPages to read subsequent pages. */
      listFulfillmentOptions: bindOperation(
        listFulfillmentOptionsOperationDefinition,
      ),
      /** Retrieves the requested attributes for a listing, including case studies and trust center information. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use listListingAttributesPages to read subsequent pages. */
      listListingAttributes: bindOperation(
        listListingAttributesOperationDefinition,
      ),
      /** Retrieves the purchase options (offers, offer sets, and principal offers) available to you. You can filter results by product, seller, purchase option type, visibility scope, and availability status. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use listPurchaseOptionsPages to read subsequent pages. */
      listPurchaseOptions: bindOperation(
        listPurchaseOptionsOperationDefinition,
      ),
      /** Retrieves the available facet values for filtering listings, such as categories, pricing models, fulfillment option types, publishers, and customer ratings. Each facet value includes a count of matching listings. This call returns one page. Use searchFacetsPages to read subsequent pages. */
      searchFacets: bindOperation(searchFacetsOperationDefinition),
      /** Searches for listings that match your search criteria and filters. You can search by keyword, filter by category, pricing model, fulfillment type, and other attributes, and sort results by relevance or customer rating. The operation returns results in pages. Use nextToken to retrieve the next page. This call returns one page. Use searchListingsPages to read subsequent pages. */
      searchListings: bindOperation(searchListingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getOfferTermsPages: bindOperationPages(getOfferTermsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getPrincipalOfferTermsPages: bindOperationPages(
        getPrincipalOfferTermsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFulfillmentOptionsPages: bindOperationPages(
        listFulfillmentOptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listListingAttributesPages: bindOperationPages(
        listListingAttributesOperationDefinition,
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
