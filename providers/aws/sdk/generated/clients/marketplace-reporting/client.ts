import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BadRequestException as Schemas_BadRequestException,
  GetBuyerDashboardInput as Schemas_GetBuyerDashboardInput,
  GetBuyerDashboardResponseContent as Schemas_GetBuyerDashboardResponseContent,
  InternalServerException as Schemas_InternalServerException,
  UnauthorizedException as Schemas_UnauthorizedException,
} from "./schemas.js";

export const marketplaceReportingService: AwsServiceDefinition = {
  service: "com.amazonaws.marketplacereporting#AWSMarketplaceReporting",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "aws-marketplace",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://reporting-marketplace.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://reporting-marketplace.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://reporting-marketplace.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://reporting-marketplace.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://reporting-marketplace.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://reporting-marketplace.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://reporting-marketplace-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://reporting-marketplace-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://reporting-marketplace-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://reporting-marketplace-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://reporting-marketplace-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://reporting-marketplace-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://reporting-marketplace.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://reporting-marketplace.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://reporting-marketplace.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://reporting-marketplace.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://reporting-marketplace.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://reporting-marketplace.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://reporting-marketplace-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://reporting-marketplace-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://reporting-marketplace-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://reporting-marketplace-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://reporting-marketplace-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://reporting-marketplace-fips.{region}.api.amazonwebservices.eu",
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

const marketplaceReportingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const marketplaceReportingErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const marketplaceReportingErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const marketplaceReportingErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const getBuyerDashboardOperation = () =>
  ({
    name: "GetBuyerDashboard",
    method: "POST",
    path: "/getBuyerDashboard",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetBuyerDashboardInput.mapFields(
        FxStruct_pick(["embeddingDomains", "dashboardIdentifier"]),
      ),
    },
    input: Schemas_GetBuyerDashboardInput,
    output: Schemas_GetBuyerDashboardResponseContent,
    errors: [
      marketplaceReportingErrorAccessDeniedException,
      marketplaceReportingErrorBadRequestException,
      marketplaceReportingErrorInternalServerException,
      marketplaceReportingErrorUnauthorizedException,
    ],
  }) as const;

/** Generates an embedding URL for an Amazon QuickSight dashboard for an anonymous user. */
export const makeGetBuyerDashboard = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceReportingService)(
      getBuyerDashboardOperation(),
    ),
  );

/** The makeMarketplaceReportingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceReportingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(marketplaceReportingService);
    return {
      /** Generates an embedding URL for an Amazon QuickSight dashboard for an anonymous user. */
      getBuyerDashboard: bindOperation(getBuyerDashboardOperation()),
    };
  },
);
