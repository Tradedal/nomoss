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
  BadRequestException,
  ConflictException,
  CreateDataSubscriptionInput,
  CreateDataSubscriptionResponseContent,
  DeleteDataSubscriptionInput,
  GetBuyerDashboardInput,
  GetBuyerDashboardResponseContent,
  GetDataSubscriptionInput,
  GetDataSubscriptionResponseContent,
  IdempotentParameterMismatchException,
  InternalServerException,
  KmsKeyAccessException,
  ListDataSubscriptionsInput,
  ListDataSubscriptionsResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  S3AccessException,
  ServiceQuotaExceededException,
  TagResourceInput,
  ThrottlingException,
  UnauthorizedException,
  UntagResourceInput,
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
  schema: AccessDeniedException,
};

const marketplaceReportingErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const marketplaceReportingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const marketplaceReportingErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: IdempotentParameterMismatchException,
};

const marketplaceReportingErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const marketplaceReportingErrorKmsKeyAccessException = {
  name: "KmsKeyAccessException",
  retryable: null,
  schema: KmsKeyAccessException,
};

const marketplaceReportingErrorS3AccessException = {
  name: "S3AccessException",
  retryable: null,
  schema: S3AccessException,
};

const marketplaceReportingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const marketplaceReportingErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const marketplaceReportingErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const marketplaceReportingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const createDataSubscriptionOperation = () =>
  ({
    name: "CreateDataSubscription",
    method: "POST",
    path: "/createDataSubscription",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateDataSubscriptionInput.mapFields(
        pick([
          "s3Arn",
          "datasetIdentifier",
          "deliveryMethod",
          "kmsKeyArn",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: CreateDataSubscriptionInput,
    output: CreateDataSubscriptionResponseContent,
    errors: [
      marketplaceReportingErrorAccessDeniedException,
      marketplaceReportingErrorBadRequestException,
      marketplaceReportingErrorConflictException,
      marketplaceReportingErrorIdempotentParameterMismatchException,
      marketplaceReportingErrorInternalServerException,
      marketplaceReportingErrorKmsKeyAccessException,
      marketplaceReportingErrorS3AccessException,
      marketplaceReportingErrorServiceQuotaExceededException,
      marketplaceReportingErrorThrottlingException,
      marketplaceReportingErrorUnauthorizedException,
    ],
  }) as const;

const deleteDataSubscriptionOperation = () =>
  ({
    name: "DeleteDataSubscription",
    method: "POST",
    path: "/deleteDataSubscription",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteDataSubscriptionInput.mapFields(
        pick(["dataSubscriptionIdentifier"]),
      ),
    },
    input: DeleteDataSubscriptionInput,
    output: Empty(200),
    errors: [
      marketplaceReportingErrorAccessDeniedException,
      marketplaceReportingErrorBadRequestException,
      marketplaceReportingErrorInternalServerException,
      marketplaceReportingErrorResourceNotFoundException,
      marketplaceReportingErrorThrottlingException,
      marketplaceReportingErrorUnauthorizedException,
    ],
  }) as const;

const getBuyerDashboardOperation = () =>
  ({
    name: "GetBuyerDashboard",
    method: "POST",
    path: "/getBuyerDashboard",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetBuyerDashboardInput.mapFields(
        pick(["embeddingDomains", "dashboardIdentifier"]),
      ),
    },
    input: GetBuyerDashboardInput,
    output: GetBuyerDashboardResponseContent,
    errors: [
      marketplaceReportingErrorAccessDeniedException,
      marketplaceReportingErrorBadRequestException,
      marketplaceReportingErrorInternalServerException,
      marketplaceReportingErrorUnauthorizedException,
    ],
  }) as const;

const getDataSubscriptionOperation = () =>
  ({
    name: "GetDataSubscription",
    method: "POST",
    path: "/getDataSubscription",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetDataSubscriptionInput.mapFields(
        pick(["dataSubscriptionIdentifier"]),
      ),
    },
    input: GetDataSubscriptionInput,
    output: GetDataSubscriptionResponseContent,
    errors: [
      marketplaceReportingErrorAccessDeniedException,
      marketplaceReportingErrorBadRequestException,
      marketplaceReportingErrorInternalServerException,
      marketplaceReportingErrorResourceNotFoundException,
      marketplaceReportingErrorThrottlingException,
      marketplaceReportingErrorUnauthorizedException,
    ],
  }) as const;

const listDataSubscriptionsOperation = () =>
  ({
    name: "ListDataSubscriptions",
    method: "POST",
    path: "/listDataSubscriptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListDataSubscriptionsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListDataSubscriptionsInput,
    output: ListDataSubscriptionsResponseContent,
    errors: [
      marketplaceReportingErrorAccessDeniedException,
      marketplaceReportingErrorBadRequestException,
      marketplaceReportingErrorInternalServerException,
      marketplaceReportingErrorThrottlingException,
      marketplaceReportingErrorUnauthorizedException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/listTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      marketplaceReportingErrorAccessDeniedException,
      marketplaceReportingErrorBadRequestException,
      marketplaceReportingErrorInternalServerException,
      marketplaceReportingErrorResourceNotFoundException,
      marketplaceReportingErrorThrottlingException,
      marketplaceReportingErrorUnauthorizedException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TagResourceInput.mapFields(pick(["resourceArn", "tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
    errors: [
      marketplaceReportingErrorAccessDeniedException,
      marketplaceReportingErrorBadRequestException,
      marketplaceReportingErrorInternalServerException,
      marketplaceReportingErrorResourceNotFoundException,
      marketplaceReportingErrorThrottlingException,
      marketplaceReportingErrorUnauthorizedException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/untagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UntagResourceInput.mapFields(pick(["tagKeys", "resourceArn"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      marketplaceReportingErrorAccessDeniedException,
      marketplaceReportingErrorBadRequestException,
      marketplaceReportingErrorInternalServerException,
      marketplaceReportingErrorResourceNotFoundException,
      marketplaceReportingErrorThrottlingException,
      marketplaceReportingErrorUnauthorizedException,
    ],
  }) as const;

/** Creates a data subscription that delivers a seller dataset to an S3 bucket in the caller's AWS account on a schedule. The delivery destination is validated before the subscription is created: the service performs a test write to the bucket as its delivery principal using the supplied KMS key. Subscriptions are immutable; delete and recreate to change one. */
export const makeCreateDataSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceReportingService)(
      createDataSubscriptionOperation(),
    ),
  );

/** Deletes a data subscription owned by the calling account. Delivery stops immediately; data already delivered stays in the caller's bucket. Deleting an already-deleted subscription succeeds. Success means AWS accepted the request. */
export const makeDeleteDataSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceReportingService)(
      deleteDataSubscriptionOperation(),
    ),
  );

/** Generates an embedding URL for an Amazon QuickSight dashboard for an anonymous user. */
export const makeGetBuyerDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceReportingService)(
      getBuyerDashboardOperation(),
    ),
  );

/** Returns the full details of a data subscription owned by the calling account, including its delivery status and how far delivery has progressed. */
export const makeGetDataSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceReportingService)(
      getDataSubscriptionOperation(),
    ),
  );

/** Lists the data subscriptions owned by the calling account. Deleted subscriptions are not listed; use GetDataSubscription to retrieve a deleted subscription by its ARN. This call returns one page. Use listDataSubscriptionsPages to read subsequent pages. */
export const makeListDataSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceReportingService)(
      listDataSubscriptionsOperation(),
    ),
  );

/** Lists the tags on a data subscription owned by the calling account. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceReportingService)(
      listTagsForResourceOperation(),
    ),
  );

/** Adds or overwrites tags on a data subscription owned by the calling account. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceReportingService)(tagResourceOperation()),
  );

/** Removes the named tag keys from a data subscription owned by the calling account. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceReportingService)(untagResourceOperation()),
  );

/** The makeMarketplaceReportingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceReportingClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(marketplaceReportingService);
    const bindOperationPages = aws.bindOperationPages(
      marketplaceReportingService,
    );
    const listDataSubscriptionsOperationDefinition =
      listDataSubscriptionsOperation();
    return {
      /** Creates a data subscription that delivers a seller dataset to an S3 bucket in the caller's AWS account on a schedule. The delivery destination is validated before the subscription is created: the service performs a test write to the bucket as its delivery principal using the supplied KMS key. Subscriptions are immutable; delete and recreate to change one. */
      createDataSubscription: bindOperation(createDataSubscriptionOperation()),
      /** Deletes a data subscription owned by the calling account. Delivery stops immediately; data already delivered stays in the caller's bucket. Deleting an already-deleted subscription succeeds. Success means AWS accepted the request. */
      deleteDataSubscription: bindOperation(deleteDataSubscriptionOperation()),
      /** Generates an embedding URL for an Amazon QuickSight dashboard for an anonymous user. */
      getBuyerDashboard: bindOperation(getBuyerDashboardOperation()),
      /** Returns the full details of a data subscription owned by the calling account, including its delivery status and how far delivery has progressed. */
      getDataSubscription: bindOperation(getDataSubscriptionOperation()),
      /** Lists the data subscriptions owned by the calling account. Deleted subscriptions are not listed; use GetDataSubscription to retrieve a deleted subscription by its ARN. This call returns one page. Use listDataSubscriptionsPages to read subsequent pages. */
      listDataSubscriptions: bindOperation(
        listDataSubscriptionsOperationDefinition,
      ),
      /** Lists the tags on a data subscription owned by the calling account. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds or overwrites tags on a data subscription owned by the calling account. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the named tag keys from a data subscription owned by the calling account. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSubscriptionsPages: bindOperationPages(
        listDataSubscriptionsOperationDefinition,
      ),
    };
  },
);
