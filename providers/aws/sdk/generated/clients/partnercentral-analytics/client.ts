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
  TooManyRequestsException,
  UntagResourceInput,
} from "./schemas.js";

export const partnerCentralAnalyticsService: AwsServiceDefinition = {
  service: "com.amazonaws.partnercentralanalytics#PartnerCentralAnalytics",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "partnercentral",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://partnercentral-analytics.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-analytics.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-analytics.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-analytics.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-analytics.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-analytics.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://partnercentral-analytics-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-analytics-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-analytics-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-analytics-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-analytics-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-analytics-fips.{region}.api.amazonwebservices.eu",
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

const partnerCentralAnalyticsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const partnerCentralAnalyticsErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const partnerCentralAnalyticsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const partnerCentralAnalyticsErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: IdempotentParameterMismatchException,
};

const partnerCentralAnalyticsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const partnerCentralAnalyticsErrorKmsKeyAccessException = {
  name: "KmsKeyAccessException",
  retryable: null,
  schema: KmsKeyAccessException,
};

const partnerCentralAnalyticsErrorS3AccessException = {
  name: "S3AccessException",
  retryable: null,
  schema: S3AccessException,
};

const partnerCentralAnalyticsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const partnerCentralAnalyticsErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const partnerCentralAnalyticsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const createDataSubscriptionOperation = () =>
  ({
    name: "CreateDataSubscription",
    method: "POST",
    path: "/CreateDataSubscription",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateDataSubscriptionInput.mapFields(
        pick([
          "s3Arn",
          "deliveryMethod",
          "catalog",
          "kmsKeyArn",
          "clientToken",
          "datasetName",
          "tags",
        ]),
      ),
    },
    input: CreateDataSubscriptionInput,
    output: CreateDataSubscriptionResponseContent,
    errors: [
      partnerCentralAnalyticsErrorAccessDeniedException,
      partnerCentralAnalyticsErrorBadRequestException,
      partnerCentralAnalyticsErrorConflictException,
      partnerCentralAnalyticsErrorIdempotentParameterMismatchException,
      partnerCentralAnalyticsErrorInternalServerException,
      partnerCentralAnalyticsErrorKmsKeyAccessException,
      partnerCentralAnalyticsErrorS3AccessException,
      partnerCentralAnalyticsErrorServiceQuotaExceededException,
      partnerCentralAnalyticsErrorTooManyRequestsException,
    ],
  }) as const;

const deleteDataSubscriptionOperation = () =>
  ({
    name: "DeleteDataSubscription",
    method: "POST",
    path: "/DeleteDataSubscription",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteDataSubscriptionInput.mapFields(
        pick(["catalog", "dataSubscriptionIdentifier"]),
      ),
    },
    input: DeleteDataSubscriptionInput,
    output: Empty(200),
    errors: [
      partnerCentralAnalyticsErrorAccessDeniedException,
      partnerCentralAnalyticsErrorBadRequestException,
      partnerCentralAnalyticsErrorInternalServerException,
      partnerCentralAnalyticsErrorResourceNotFoundException,
      partnerCentralAnalyticsErrorTooManyRequestsException,
    ],
  }) as const;

const getDataSubscriptionOperation = () =>
  ({
    name: "GetDataSubscription",
    method: "POST",
    path: "/GetDataSubscription",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetDataSubscriptionInput.mapFields(
        pick(["catalog", "dataSubscriptionIdentifier"]),
      ),
    },
    input: GetDataSubscriptionInput,
    output: GetDataSubscriptionResponseContent,
    errors: [
      partnerCentralAnalyticsErrorAccessDeniedException,
      partnerCentralAnalyticsErrorBadRequestException,
      partnerCentralAnalyticsErrorInternalServerException,
      partnerCentralAnalyticsErrorResourceNotFoundException,
      partnerCentralAnalyticsErrorTooManyRequestsException,
    ],
  }) as const;

const listDataSubscriptionsOperation = () =>
  ({
    name: "ListDataSubscriptions",
    method: "POST",
    path: "/ListDataSubscriptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListDataSubscriptionsInput.mapFields(
        pick(["catalog", "maxResults", "nextToken"]),
      ),
    },
    input: ListDataSubscriptionsInput,
    output: ListDataSubscriptionsResponseContent,
    errors: [
      partnerCentralAnalyticsErrorAccessDeniedException,
      partnerCentralAnalyticsErrorBadRequestException,
      partnerCentralAnalyticsErrorInternalServerException,
      partnerCentralAnalyticsErrorTooManyRequestsException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/ListTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTagsForResourceInput.mapFields(
        pick(["catalog", "resourceArn"]),
      ),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      partnerCentralAnalyticsErrorAccessDeniedException,
      partnerCentralAnalyticsErrorBadRequestException,
      partnerCentralAnalyticsErrorInternalServerException,
      partnerCentralAnalyticsErrorResourceNotFoundException,
      partnerCentralAnalyticsErrorTooManyRequestsException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/TagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TagResourceInput.mapFields(
        pick(["catalog", "resourceArn", "tags"]),
      ),
    },
    input: TagResourceInput,
    output: Empty(200),
    errors: [
      partnerCentralAnalyticsErrorAccessDeniedException,
      partnerCentralAnalyticsErrorBadRequestException,
      partnerCentralAnalyticsErrorInternalServerException,
      partnerCentralAnalyticsErrorResourceNotFoundException,
      partnerCentralAnalyticsErrorTooManyRequestsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/UntagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UntagResourceInput.mapFields(
        pick(["catalog", "tagKeys", "resourceArn"]),
      ),
    },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      partnerCentralAnalyticsErrorAccessDeniedException,
      partnerCentralAnalyticsErrorBadRequestException,
      partnerCentralAnalyticsErrorInternalServerException,
      partnerCentralAnalyticsErrorResourceNotFoundException,
      partnerCentralAnalyticsErrorTooManyRequestsException,
    ],
  }) as const;

/** Creates a data subscription that delivers a partner analytics dataset to an S3 bucket in the caller's AWS account on a schedule. The delivery destination is validated before the subscription is created: the service performs a test write to the bucket as its delivery principal using the supplied KMS key. Subscriptions are immutable; delete and recreate to change one. */
export const makeCreateDataSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAnalyticsService)(
      createDataSubscriptionOperation(),
    ),
  );

/** Deletes a data subscription owned by the calling account. Delivery stops immediately; data already delivered stays in the caller's bucket. Deleting an already-deleted subscription succeeds. Success means AWS accepted the request. */
export const makeDeleteDataSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAnalyticsService)(
      deleteDataSubscriptionOperation(),
    ),
  );

/** Returns the full details of a data subscription owned by the calling account, including its delivery status and how far delivery has progressed. */
export const makeGetDataSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAnalyticsService)(
      getDataSubscriptionOperation(),
    ),
  );

/** Lists the data subscriptions owned by the calling account in the given catalog. Deleted subscriptions are not listed; use GetDataSubscription to retrieve a deleted subscription by its ARN. This call returns one page. Use listDataSubscriptionsPages to read subsequent pages. */
export const makeListDataSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAnalyticsService)(
      listDataSubscriptionsOperation(),
    ),
  );

/** Lists the tags on a data subscription owned by the calling account. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAnalyticsService)(
      listTagsForResourceOperation(),
    ),
  );

/** Adds or overwrites tags on a data subscription owned by the calling account. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAnalyticsService)(tagResourceOperation()),
  );

/** Removes the named tag keys from a data subscription owned by the calling account. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAnalyticsService)(untagResourceOperation()),
  );

/** The makePartnerCentralAnalyticsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePartnerCentralAnalyticsClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(partnerCentralAnalyticsService);
    const bindOperationPages = aws.bindOperationPages(
      partnerCentralAnalyticsService,
    );
    const listDataSubscriptionsOperationDefinition =
      listDataSubscriptionsOperation();
    return {
      /** Creates a data subscription that delivers a partner analytics dataset to an S3 bucket in the caller's AWS account on a schedule. The delivery destination is validated before the subscription is created: the service performs a test write to the bucket as its delivery principal using the supplied KMS key. Subscriptions are immutable; delete and recreate to change one. */
      createDataSubscription: bindOperation(createDataSubscriptionOperation()),
      /** Deletes a data subscription owned by the calling account. Delivery stops immediately; data already delivered stays in the caller's bucket. Deleting an already-deleted subscription succeeds. Success means AWS accepted the request. */
      deleteDataSubscription: bindOperation(deleteDataSubscriptionOperation()),
      /** Returns the full details of a data subscription owned by the calling account, including its delivery status and how far delivery has progressed. */
      getDataSubscription: bindOperation(getDataSubscriptionOperation()),
      /** Lists the data subscriptions owned by the calling account in the given catalog. Deleted subscriptions are not listed; use GetDataSubscription to retrieve a deleted subscription by its ARN. This call returns one page. Use listDataSubscriptionsPages to read subsequent pages. */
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
