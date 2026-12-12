import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  GetEntitlementsRequest as Schemas_GetEntitlementsRequest,
  GetEntitlementsResult as Schemas_GetEntitlementsResult,
  InternalServiceErrorException as Schemas_InternalServiceErrorException,
  InvalidParameterException as Schemas_InvalidParameterException,
  ThrottlingException as Schemas_ThrottlingException,
} from "./schemas.js";

export const marketplaceEntitlementServiceService: AwsServiceDefinition = {
  service:
    "com.amazonaws.marketplaceentitlementservice#AWSMPEntitlementService",
  version: "2017-01-11",
  protocol: "awsJson1_1",
  signingName: "aws-marketplace",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://entitlement.marketplace.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://entitlement-marketplace.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://entitlement.marketplace.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://entitlement.marketplace.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://entitlement.marketplace.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://entitlement-marketplace.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://entitlement.marketplace-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://entitlement.marketplace-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://entitlement.marketplace-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://entitlement.marketplace-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://entitlement.marketplace-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://entitlement.marketplace-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://entitlement-marketplace.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://entitlement.marketplace.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://entitlement-marketplace.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://entitlement.marketplace.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://entitlement.marketplace.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://entitlement.marketplace.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://entitlement.marketplace.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://entitlement.marketplace-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://entitlement.marketplace-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://entitlement.marketplace-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://entitlement.marketplace-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://entitlement.marketplace-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://entitlement.marketplace-fips.{region}.api.amazonwebservices.eu",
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

const marketplaceEntitlementServiceErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const marketplaceEntitlementServiceErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const marketplaceEntitlementServiceErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: Schemas_InternalServiceErrorException,
};

const getEntitlementsOperation = () =>
  ({
    name: "GetEntitlements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPEntitlementService.GetEntitlements",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetEntitlementsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetEntitlementsRequest,
    output: Schemas_GetEntitlementsResult,
    errors: [
      marketplaceEntitlementServiceErrorInvalidParameterException,
      marketplaceEntitlementServiceErrorThrottlingException,
      marketplaceEntitlementServiceErrorInternalServiceErrorException,
    ],
  }) as const;

/** GetEntitlements retrieves entitlement values for a given product. The results can be filtered based on customer identifier, AWS account ID, license ARN, or product dimensions. This call returns one page. Use getEntitlementsPages to read subsequent pages. */
export const makeGetEntitlements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceEntitlementServiceService)(
      getEntitlementsOperation(),
    ),
  );

/** The makeMarketplaceEntitlementServiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceEntitlementServiceClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(
      marketplaceEntitlementServiceService,
    );
    const bindOperationPages = aws.bindOperationPages(
      marketplaceEntitlementServiceService,
    );
    const getEntitlementsOperationDefinition = getEntitlementsOperation();
    return {
      /** GetEntitlements retrieves entitlement values for a given product. The results can be filtered based on customer identifier, AWS account ID, license ARN, or product dimensions. This call returns one page. Use getEntitlementsPages to read subsequent pages. */
      getEntitlements: bindOperation(getEntitlementsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEntitlementsPages: bindOperationPages(
        getEntitlementsOperationDefinition,
      ),
    };
  });
