import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  BatchMeterUsageRequest,
  BatchMeterUsageResult,
  CustomerNotEntitledException,
  DisabledApiException,
  DuplicateRequestException,
  ExpiredTokenException,
  IdempotencyConflictException,
  InternalServiceErrorException,
  InvalidCustomerIdentifierException,
  InvalidEndpointRegionException,
  InvalidLicenseException,
  InvalidProductCodeException,
  InvalidPublicKeyVersionException,
  InvalidRegionException,
  InvalidTagException,
  InvalidTokenException,
  InvalidUsageAllocationsException,
  InvalidUsageDimensionException,
  MeterUsageRequest,
  MeterUsageResult,
  PlatformNotSupportedException,
  RegisterUsageRequest,
  RegisterUsageResult,
  ResolveCustomerRequest,
  ResolveCustomerResult,
  ThrottlingException,
  TimestampOutOfBoundsException,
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
  schema: DisabledApiException,
};

const marketplaceMeteringErrorInvalidCustomerIdentifierException = {
  name: "InvalidCustomerIdentifierException",
  retryable: null,
  schema: InvalidCustomerIdentifierException,
};

const marketplaceMeteringErrorInvalidLicenseException = {
  name: "InvalidLicenseException",
  retryable: null,
  schema: InvalidLicenseException,
};

const marketplaceMeteringErrorInvalidProductCodeException = {
  name: "InvalidProductCodeException",
  retryable: null,
  schema: InvalidProductCodeException,
};

const marketplaceMeteringErrorInvalidTagException = {
  name: "InvalidTagException",
  retryable: null,
  schema: InvalidTagException,
};

const marketplaceMeteringErrorInvalidUsageAllocationsException = {
  name: "InvalidUsageAllocationsException",
  retryable: null,
  schema: InvalidUsageAllocationsException,
};

const marketplaceMeteringErrorInvalidUsageDimensionException = {
  name: "InvalidUsageDimensionException",
  retryable: null,
  schema: InvalidUsageDimensionException,
};

const marketplaceMeteringErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const marketplaceMeteringErrorTimestampOutOfBoundsException = {
  name: "TimestampOutOfBoundsException",
  retryable: null,
  schema: TimestampOutOfBoundsException,
};

const marketplaceMeteringErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: InternalServiceErrorException,
};

const marketplaceMeteringErrorCustomerNotEntitledException = {
  name: "CustomerNotEntitledException",
  retryable: null,
  schema: CustomerNotEntitledException,
};

const marketplaceMeteringErrorDuplicateRequestException = {
  name: "DuplicateRequestException",
  retryable: null,
  schema: DuplicateRequestException,
};

const marketplaceMeteringErrorInvalidEndpointRegionException = {
  name: "InvalidEndpointRegionException",
  retryable: null,
  schema: InvalidEndpointRegionException,
};

const marketplaceMeteringErrorIdempotencyConflictException = {
  name: "IdempotencyConflictException",
  retryable: null,
  schema: IdempotencyConflictException,
};

const marketplaceMeteringErrorInvalidPublicKeyVersionException = {
  name: "InvalidPublicKeyVersionException",
  retryable: null,
  schema: InvalidPublicKeyVersionException,
};

const marketplaceMeteringErrorInvalidRegionException = {
  name: "InvalidRegionException",
  retryable: null,
  schema: InvalidRegionException,
};

const marketplaceMeteringErrorPlatformNotSupportedException = {
  name: "PlatformNotSupportedException",
  retryable: null,
  schema: PlatformNotSupportedException,
};

const marketplaceMeteringErrorExpiredTokenException = {
  name: "ExpiredTokenException",
  retryable: null,
  schema: ExpiredTokenException,
};

const marketplaceMeteringErrorInvalidTokenException = {
  name: "InvalidTokenException",
  retryable: null,
  schema: InvalidTokenException,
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
      payload: BatchMeterUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchMeterUsageRequest,
    output: BatchMeterUsageResult,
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
      payload: MeterUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: MeterUsageRequest,
    output: MeterUsageResult,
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
      payload: RegisterUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterUsageRequest,
    output: RegisterUsageResult,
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
      payload: ResolveCustomerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResolveCustomerRequest,
    output: ResolveCustomerResult,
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
  map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceMeteringService)(batchMeterUsageOperation()),
  );

/** As a seller, your software hosted in the buyer's Amazon Web Services account uses this API action to emit metering records directly to Amazon Web Services Marketplace. You must use the following buyer Amazon Web Services account credentials to sign the API request. */
export const makeMeterUsage = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceMeteringService)(meterUsageOperation()),
  );

/** Paid container software products sold through Amazon Web Services Marketplace must integrate with the Amazon Web Services Marketplace Metering Service and call the RegisterUsage operation for software entitlement and metering. Free and BYOL products for Amazon ECS or Amazon EKS aren't required to call RegisterUsage, but you may choose to do so if you would like to receive usage data in your seller reports. The sections below explain the behavior of RegisterUsage. RegisterUsage performs two primary functions: metering and entitlement. */
export const makeRegisterUsage = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceMeteringService)(registerUsageOperation()),
  );

/** ResolveCustomer is called by a SaaS application during the registration process. When a buyer visits your website during the registration process, the buyer submits a registration token through their browser. The registration token is resolved through this API to obtain a CustomerIdentifier along with the CustomerAWSAccountId, ProductCode, and LicenseArn. */
export const makeResolveCustomer = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceMeteringService)(resolveCustomerOperation()),
  );

/** The makeMarketplaceMeteringClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceMeteringClient = /* @__PURE__ */ map(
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
