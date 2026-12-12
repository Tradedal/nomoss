import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  BatchMeterUsageRequest as Schemas_BatchMeterUsageRequest,
  BatchMeterUsageResult as Schemas_BatchMeterUsageResult,
  CustomerNotEntitledException as Schemas_CustomerNotEntitledException,
  DisabledApiException as Schemas_DisabledApiException,
  DuplicateRequestException as Schemas_DuplicateRequestException,
  ExpiredTokenException as Schemas_ExpiredTokenException,
  IdempotencyConflictException as Schemas_IdempotencyConflictException,
  InternalServiceErrorException as Schemas_InternalServiceErrorException,
  InvalidCustomerIdentifierException as Schemas_InvalidCustomerIdentifierException,
  InvalidEndpointRegionException as Schemas_InvalidEndpointRegionException,
  InvalidLicenseException as Schemas_InvalidLicenseException,
  InvalidProductCodeException as Schemas_InvalidProductCodeException,
  InvalidPublicKeyVersionException as Schemas_InvalidPublicKeyVersionException,
  InvalidRegionException as Schemas_InvalidRegionException,
  InvalidTagException as Schemas_InvalidTagException,
  InvalidTokenException as Schemas_InvalidTokenException,
  InvalidUsageAllocationsException as Schemas_InvalidUsageAllocationsException,
  InvalidUsageDimensionException as Schemas_InvalidUsageDimensionException,
  MeterUsageRequest as Schemas_MeterUsageRequest,
  MeterUsageResult as Schemas_MeterUsageResult,
  PlatformNotSupportedException as Schemas_PlatformNotSupportedException,
  RegisterUsageRequest as Schemas_RegisterUsageRequest,
  RegisterUsageResult as Schemas_RegisterUsageResult,
  ResolveCustomerRequest as Schemas_ResolveCustomerRequest,
  ResolveCustomerResult as Schemas_ResolveCustomerResult,
  ThrottlingException as Schemas_ThrottlingException,
  TimestampOutOfBoundsException as Schemas_TimestampOutOfBoundsException,
} from "./schemas.js";

export const marketplaceMeteringService: AwsServiceDefinition = {
  service: "com.amazonaws.marketplacemetering#AWSMPMeteringService",
  version: "2016-01-14",
  protocol: "awsJson1_1",
  signingName: "aws-marketplace",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://metering.marketplace.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://metering.marketplace.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://metering.marketplace.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://metering.marketplace.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://metering.marketplace.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://metering-marketplace.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://metering.marketplace-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://metering.marketplace-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://metering.marketplace-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://metering.marketplace-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://metering.marketplace-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://metering.marketplace-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://metering-marketplace.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://metering-marketplace.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://metering.marketplace.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://metering.marketplace.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://metering.marketplace.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://metering.marketplace.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://metering.marketplace-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://metering.marketplace-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://metering.marketplace-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://metering.marketplace-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://metering.marketplace-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://metering.marketplace-fips.{region}.api.amazonwebservices.eu",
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

const marketplaceMeteringErrorDisabledApiException = {
  name: "DisabledApiException",
  retryable: null,
  schema: Schemas_DisabledApiException,
};

const marketplaceMeteringErrorInvalidCustomerIdentifierException = {
  name: "InvalidCustomerIdentifierException",
  retryable: null,
  schema: Schemas_InvalidCustomerIdentifierException,
};

const marketplaceMeteringErrorInvalidLicenseException = {
  name: "InvalidLicenseException",
  retryable: null,
  schema: Schemas_InvalidLicenseException,
};

const marketplaceMeteringErrorInvalidProductCodeException = {
  name: "InvalidProductCodeException",
  retryable: null,
  schema: Schemas_InvalidProductCodeException,
};

const marketplaceMeteringErrorInvalidTagException = {
  name: "InvalidTagException",
  retryable: null,
  schema: Schemas_InvalidTagException,
};

const marketplaceMeteringErrorInvalidUsageAllocationsException = {
  name: "InvalidUsageAllocationsException",
  retryable: null,
  schema: Schemas_InvalidUsageAllocationsException,
};

const marketplaceMeteringErrorInvalidUsageDimensionException = {
  name: "InvalidUsageDimensionException",
  retryable: null,
  schema: Schemas_InvalidUsageDimensionException,
};

const marketplaceMeteringErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const marketplaceMeteringErrorTimestampOutOfBoundsException = {
  name: "TimestampOutOfBoundsException",
  retryable: null,
  schema: Schemas_TimestampOutOfBoundsException,
};

const marketplaceMeteringErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: Schemas_InternalServiceErrorException,
};

const marketplaceMeteringErrorCustomerNotEntitledException = {
  name: "CustomerNotEntitledException",
  retryable: null,
  schema: Schemas_CustomerNotEntitledException,
};

const marketplaceMeteringErrorDuplicateRequestException = {
  name: "DuplicateRequestException",
  retryable: null,
  schema: Schemas_DuplicateRequestException,
};

const marketplaceMeteringErrorInvalidEndpointRegionException = {
  name: "InvalidEndpointRegionException",
  retryable: null,
  schema: Schemas_InvalidEndpointRegionException,
};

const marketplaceMeteringErrorIdempotencyConflictException = {
  name: "IdempotencyConflictException",
  retryable: null,
  schema: Schemas_IdempotencyConflictException,
};

const marketplaceMeteringErrorInvalidPublicKeyVersionException = {
  name: "InvalidPublicKeyVersionException",
  retryable: null,
  schema: Schemas_InvalidPublicKeyVersionException,
};

const marketplaceMeteringErrorInvalidRegionException = {
  name: "InvalidRegionException",
  retryable: null,
  schema: Schemas_InvalidRegionException,
};

const marketplaceMeteringErrorPlatformNotSupportedException = {
  name: "PlatformNotSupportedException",
  retryable: null,
  schema: Schemas_PlatformNotSupportedException,
};

const marketplaceMeteringErrorExpiredTokenException = {
  name: "ExpiredTokenException",
  retryable: null,
  schema: Schemas_ExpiredTokenException,
};

const marketplaceMeteringErrorInvalidTokenException = {
  name: "InvalidTokenException",
  retryable: null,
  schema: Schemas_InvalidTokenException,
};

const batchMeterUsageOperation = () =>
  ({
    name: "BatchMeterUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPMeteringService.BatchMeterUsage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchMeterUsageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchMeterUsageRequest,
    output: Schemas_BatchMeterUsageResult,
    errors: [
      marketplaceMeteringErrorDisabledApiException,
      marketplaceMeteringErrorInvalidCustomerIdentifierException,
      marketplaceMeteringErrorInvalidLicenseException,
      marketplaceMeteringErrorInvalidProductCodeException,
      marketplaceMeteringErrorInvalidTagException,
      marketplaceMeteringErrorInvalidUsageAllocationsException,
      marketplaceMeteringErrorInvalidUsageDimensionException,
      marketplaceMeteringErrorThrottlingException,
      marketplaceMeteringErrorTimestampOutOfBoundsException,
      marketplaceMeteringErrorInternalServiceErrorException,
    ],
  }) as const;

const meterUsageOperation = () =>
  ({
    name: "MeterUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPMeteringService.MeterUsage",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_MeterUsageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_MeterUsageRequest,
    output: Schemas_MeterUsageResult,
    errors: [
      marketplaceMeteringErrorCustomerNotEntitledException,
      marketplaceMeteringErrorDuplicateRequestException,
      marketplaceMeteringErrorInvalidEndpointRegionException,
      marketplaceMeteringErrorInvalidProductCodeException,
      marketplaceMeteringErrorInvalidTagException,
      marketplaceMeteringErrorInvalidUsageAllocationsException,
      marketplaceMeteringErrorInvalidUsageDimensionException,
      marketplaceMeteringErrorThrottlingException,
      marketplaceMeteringErrorTimestampOutOfBoundsException,
      marketplaceMeteringErrorIdempotencyConflictException,
      marketplaceMeteringErrorInternalServiceErrorException,
    ],
  }) as const;

const registerUsageOperation = () =>
  ({
    name: "RegisterUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPMeteringService.RegisterUsage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RegisterUsageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RegisterUsageRequest,
    output: Schemas_RegisterUsageResult,
    errors: [
      marketplaceMeteringErrorCustomerNotEntitledException,
      marketplaceMeteringErrorDisabledApiException,
      marketplaceMeteringErrorInvalidProductCodeException,
      marketplaceMeteringErrorInvalidPublicKeyVersionException,
      marketplaceMeteringErrorInvalidRegionException,
      marketplaceMeteringErrorPlatformNotSupportedException,
      marketplaceMeteringErrorThrottlingException,
      marketplaceMeteringErrorInternalServiceErrorException,
    ],
  }) as const;

const resolveCustomerOperation = () =>
  ({
    name: "ResolveCustomer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPMeteringService.ResolveCustomer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ResolveCustomerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ResolveCustomerRequest,
    output: Schemas_ResolveCustomerResult,
    errors: [
      marketplaceMeteringErrorDisabledApiException,
      marketplaceMeteringErrorExpiredTokenException,
      marketplaceMeteringErrorInvalidTokenException,
      marketplaceMeteringErrorThrottlingException,
      marketplaceMeteringErrorInternalServiceErrorException,
    ],
  }) as const;

/** The Amazon Web Services Marketplace AI Metering Agent Skill (aws-marketplace-metering) helps an AI coding agent integrate your SaaS product's usage reporting with the BatchMeterUsage API. The skill is a curated package of instructions and reference material that guides your AI coding agent through building, deploying, and testing the metering integration. To get the skill on demand without checking it out locally, install the Amazon Web Services MCP Server in your coding agent; the agent then discovers and loads the skill at runtime. The skill source is also available on GitHub. For more information, see Get started with the Amazon Web Services Marketplace AI Metering Agent Skill on the Amazon Web Services Marketplace blog. */
export const makeBatchMeterUsage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceMeteringService)(batchMeterUsageOperation()),
  );

/** As a seller, your software hosted in the buyer's Amazon Web Services account uses this API action to emit metering records directly to Amazon Web Services Marketplace. You must use the following buyer Amazon Web Services account credentials to sign the API request. */
export const makeMeterUsage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceMeteringService)(meterUsageOperation()),
  );

/** Paid container software products sold through Amazon Web Services Marketplace must integrate with the Amazon Web Services Marketplace Metering Service and call the RegisterUsage operation for software entitlement and metering. Free and BYOL products for Amazon ECS or Amazon EKS aren't required to call RegisterUsage, but you may choose to do so if you would like to receive usage data in your seller reports. The sections below explain the behavior of RegisterUsage. RegisterUsage performs two primary functions: metering and entitlement. */
export const makeRegisterUsage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceMeteringService)(registerUsageOperation()),
  );

/** ResolveCustomer is called by a SaaS application during the registration process. When a buyer visits your website during the registration process, the buyer submits a registration token through their browser. The registration token is resolved through this API to obtain a CustomerIdentifier along with the CustomerAWSAccountId, ProductCode, and LicenseArn. */
export const makeResolveCustomer = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceMeteringService)(resolveCustomerOperation()),
  );

/** The makeMarketplaceMeteringClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceMeteringClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(marketplaceMeteringService);
    return {
      /** The Amazon Web Services Marketplace AI Metering Agent Skill (aws-marketplace-metering) helps an AI coding agent integrate your SaaS product's usage reporting with the BatchMeterUsage API. The skill is a curated package of instructions and reference material that guides your AI coding agent through building, deploying, and testing the metering integration. To get the skill on demand without checking it out locally, install the Amazon Web Services MCP Server in your coding agent; the agent then discovers and loads the skill at runtime. The skill source is also available on GitHub. For more information, see Get started with the Amazon Web Services Marketplace AI Metering Agent Skill on the Amazon Web Services Marketplace blog. */
      batchMeterUsage: bindOperation(batchMeterUsageOperation()),
      /** As a seller, your software hosted in the buyer's Amazon Web Services account uses this API action to emit metering records directly to Amazon Web Services Marketplace. You must use the following buyer Amazon Web Services account credentials to sign the API request. */
      meterUsage: bindOperation(meterUsageOperation()),
      /** Paid container software products sold through Amazon Web Services Marketplace must integrate with the Amazon Web Services Marketplace Metering Service and call the RegisterUsage operation for software entitlement and metering. Free and BYOL products for Amazon ECS or Amazon EKS aren't required to call RegisterUsage, but you may choose to do so if you would like to receive usage data in your seller reports. The sections below explain the behavior of RegisterUsage. RegisterUsage performs two primary functions: metering and entitlement. */
      registerUsage: bindOperation(registerUsageOperation()),
      /** ResolveCustomer is called by a SaaS application during the registration process. When a buyer visits your website during the registration process, the buyer submits a registration token through their browser. The registration token is resolved through this API to obtain a CustomerIdentifier along with the CustomerAWSAccountId, ProductCode, and LicenseArn. */
      resolveCustomer: bindOperation(resolveCustomerOperation()),
    };
  },
);
