import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  DescribeServicesRequest as Schemas_DescribeServicesRequest,
  DescribeServicesResponse as Schemas_DescribeServicesResponse,
  ExpiredNextTokenException as Schemas_ExpiredNextTokenException,
  GetAttributeValuesRequest as Schemas_GetAttributeValuesRequest,
  GetAttributeValuesResponse as Schemas_GetAttributeValuesResponse,
  GetPriceListFileUrlRequest as Schemas_GetPriceListFileUrlRequest,
  GetPriceListFileUrlResponse as Schemas_GetPriceListFileUrlResponse,
  GetProductsRequest as Schemas_GetProductsRequest,
  GetProductsResponse as Schemas_GetProductsResponse,
  InternalErrorException as Schemas_InternalErrorException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  InvalidParameterException as Schemas_InvalidParameterException,
  ListPriceListsRequest as Schemas_ListPriceListsRequest,
  ListPriceListsResponse as Schemas_ListPriceListsResponse,
  NotFoundException as Schemas_NotFoundException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ThrottlingException as Schemas_ThrottlingException,
} from "./schemas.js";

export const pricingService: AwsServiceDefinition = {
  service: "com.amazonaws.pricing#AWSPriceListService",
  version: "2017-10-15",
  protocol: "awsJson1_1",
  signingName: "pricing",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.pricing.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.pricing.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.pricing.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.pricing.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.pricing.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.pricing.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.pricing-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.pricing-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.pricing-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.pricing-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.pricing-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.pricing-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.pricing.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.pricing.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.pricing.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.pricing.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.pricing.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.pricing.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.pricing-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.pricing-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.pricing-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.pricing-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.pricing-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.pricing-fips.{region}.api.amazonwebservices.eu",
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

const pricingErrorExpiredNextTokenException = {
  name: "ExpiredNextTokenException",
  retryable: null,
  schema: Schemas_ExpiredNextTokenException,
};

const pricingErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const pricingErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const pricingErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const pricingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const pricingErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const pricingErrorInternalErrorException = {
  name: "InternalErrorException",
  retryable: {},
  schema: Schemas_InternalErrorException,
};

const pricingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const describeServicesOperation = () =>
  ({
    name: "DescribeServices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPriceListService.DescribeServices",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeServicesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeServicesRequest,
    output: Schemas_DescribeServicesResponse,
    errors: [
      pricingErrorExpiredNextTokenException,
      pricingErrorInvalidNextTokenException,
      pricingErrorInvalidParameterException,
      pricingErrorNotFoundException,
      pricingErrorAccessDeniedException,
      pricingErrorThrottlingException,
      pricingErrorInternalErrorException,
    ],
  }) as const;

const getAttributeValuesOperation = () =>
  ({
    name: "GetAttributeValues",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPriceListService.GetAttributeValues",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetAttributeValuesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAttributeValuesRequest,
    output: Schemas_GetAttributeValuesResponse,
    errors: [
      pricingErrorExpiredNextTokenException,
      pricingErrorInvalidNextTokenException,
      pricingErrorInvalidParameterException,
      pricingErrorNotFoundException,
      pricingErrorAccessDeniedException,
      pricingErrorThrottlingException,
      pricingErrorInternalErrorException,
    ],
  }) as const;

const getPriceListFileUrlOperation = () =>
  ({
    name: "GetPriceListFileUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPriceListService.GetPriceListFileUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPriceListFileUrlRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPriceListFileUrlRequest,
    output: Schemas_GetPriceListFileUrlResponse,
    errors: [
      pricingErrorInvalidParameterException,
      pricingErrorNotFoundException,
      pricingErrorAccessDeniedException,
      pricingErrorResourceNotFoundException,
      pricingErrorThrottlingException,
      pricingErrorInternalErrorException,
    ],
  }) as const;

const getProductsOperation = () =>
  ({
    name: "GetProducts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPriceListService.GetProducts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetProductsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetProductsRequest,
    output: Schemas_GetProductsResponse,
    errors: [
      pricingErrorExpiredNextTokenException,
      pricingErrorInvalidNextTokenException,
      pricingErrorInvalidParameterException,
      pricingErrorNotFoundException,
      pricingErrorAccessDeniedException,
      pricingErrorThrottlingException,
      pricingErrorInternalErrorException,
    ],
  }) as const;

const listPriceListsOperation = () =>
  ({
    name: "ListPriceLists",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPriceListService.ListPriceLists",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPriceListsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPriceListsRequest,
    output: Schemas_ListPriceListsResponse,
    errors: [
      pricingErrorExpiredNextTokenException,
      pricingErrorInvalidNextTokenException,
      pricingErrorInvalidParameterException,
      pricingErrorNotFoundException,
      pricingErrorAccessDeniedException,
      pricingErrorResourceNotFoundException,
      pricingErrorThrottlingException,
      pricingErrorInternalErrorException,
    ],
  }) as const;

/** Returns the metadata for one service or a list of the metadata for all services. Use this without a service code to get the service codes for all services. Use it with a service code, such as AmazonEC2, to get information specific to that service, such as the attribute names available for that service. For example, some of the attribute names available for EC2 are volumeType, maxIopsVolume, operation, locationType, and instanceCapacity10xlarge. This call returns one page. Use describeServicesPages to read subsequent pages. */
export const makeDescribeServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingService)(describeServicesOperation()),
  );

/** Returns a list of attribute values. Attributes are similar to the details in a Price List API offer file. For a list of available attributes, see Offer File Definitions in the Billing and Cost Management User Guide. This call returns one page. Use getAttributeValuesPages to read subsequent pages. */
export const makeGetAttributeValues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingService)(getAttributeValuesOperation()),
  );

/** This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the Amazon Web Services Service Terms (Section 1.10). */
export const makeGetPriceListFileUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingService)(getPriceListFileUrlOperation()),
  );

/** Returns a list of all products that match the filter criteria. This call returns one page. Use getProductsPages to read subsequent pages. */
export const makeGetProducts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingService)(getProductsOperation()),
  );

/** This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the Amazon Web Services Service Terms (Section 1.10). This call returns one page. Use listPriceListsPages to read subsequent pages. */
export const makeListPriceLists = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingService)(listPriceListsOperation()),
  );

/** The makePricingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePricingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(pricingService);
    const bindOperationPages = aws.bindOperationPages(pricingService);
    const describeServicesOperationDefinition = describeServicesOperation();
    const getAttributeValuesOperationDefinition = getAttributeValuesOperation();
    const getProductsOperationDefinition = getProductsOperation();
    const listPriceListsOperationDefinition = listPriceListsOperation();
    return {
      /** Returns the metadata for one service or a list of the metadata for all services. Use this without a service code to get the service codes for all services. Use it with a service code, such as AmazonEC2, to get information specific to that service, such as the attribute names available for that service. For example, some of the attribute names available for EC2 are volumeType, maxIopsVolume, operation, locationType, and instanceCapacity10xlarge. This call returns one page. Use describeServicesPages to read subsequent pages. */
      describeServices: bindOperation(describeServicesOperationDefinition),
      /** Returns a list of attribute values. Attributes are similar to the details in a Price List API offer file. For a list of available attributes, see Offer File Definitions in the Billing and Cost Management User Guide. This call returns one page. Use getAttributeValuesPages to read subsequent pages. */
      getAttributeValues: bindOperation(getAttributeValuesOperationDefinition),
      /** This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the Amazon Web Services Service Terms (Section 1.10). */
      getPriceListFileUrl: bindOperation(getPriceListFileUrlOperation()),
      /** Returns a list of all products that match the filter criteria. This call returns one page. Use getProductsPages to read subsequent pages. */
      getProducts: bindOperation(getProductsOperationDefinition),
      /** This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the Amazon Web Services Service Terms (Section 1.10). This call returns one page. Use listPriceListsPages to read subsequent pages. */
      listPriceLists: bindOperation(listPriceListsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeServicesPages: bindOperationPages(
        describeServicesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getAttributeValuesPages: bindOperationPages(
        getAttributeValuesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getProductsPages: bindOperationPages(getProductsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPriceListsPages: bindOperationPages(
        listPriceListsOperationDefinition,
      ),
    };
  },
);
