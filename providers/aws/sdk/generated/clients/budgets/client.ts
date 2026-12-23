import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  BillingViewHealthStatusException,
  CreateBudgetActionRequest,
  CreateBudgetActionResponse,
  CreateBudgetRequest,
  CreateNotificationRequest,
  CreateSubscriberRequest,
  CreationLimitExceededException,
  DeleteBudgetActionRequest,
  DeleteBudgetActionResponse,
  DeleteBudgetRequest,
  DeleteNotificationRequest,
  DeleteSubscriberRequest,
  DescribeBudgetActionHistoriesRequest,
  DescribeBudgetActionHistoriesResponse,
  DescribeBudgetActionRequest,
  DescribeBudgetActionResponse,
  DescribeBudgetActionsForAccountRequest,
  DescribeBudgetActionsForAccountResponse,
  DescribeBudgetActionsForBudgetRequest,
  DescribeBudgetActionsForBudgetResponse,
  DescribeBudgetNotificationsForAccountRequest,
  DescribeBudgetNotificationsForAccountResponse,
  DescribeBudgetPerformanceHistoryRequest,
  DescribeBudgetPerformanceHistoryResponse,
  DescribeBudgetRequest,
  DescribeBudgetResponse,
  DescribeBudgetSpendForPrincipalRequest,
  DescribeBudgetSpendForPrincipalResponse,
  DescribeBudgetSpendRequest,
  DescribeBudgetSpendResponse,
  DescribeBudgetsRequest,
  DescribeBudgetsResponse,
  DescribeNotificationsForBudgetRequest,
  DescribeNotificationsForBudgetResponse,
  DescribeSubscribersForNotificationRequest,
  DescribeSubscribersForNotificationResponse,
  DuplicateRecordException,
  ExecuteBudgetActionRequest,
  ExecuteBudgetActionResponse,
  ExpiredNextTokenException,
  InternalErrorException,
  InvalidNextTokenException,
  InvalidParameterException,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  NotFoundException,
  ResourceLockedException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateBudgetActionRequest,
  UpdateBudgetActionResponse,
  UpdateBudgetRequest,
  UpdateNotificationRequest,
  UpdateSubscriberRequest,
} from "./schemas.js";

export const budgetsService: AwsServiceDefinition = {
  service: "com.amazonaws.budgets#AWSBudgetServiceGateway",
  version: "2016-10-20",
  protocol: "awsJson1_1",
  signingName: "budgets",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://budgets.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://budgets.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://budgets.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://budgets.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://budgets.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://budgets.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://budgets.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://budgets.global.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://budgets.global.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://budgets.global.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://budgets.global.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://budgets.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://budgets-fips.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://budgets-fips.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://budgets-fips.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://budgets-fips.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://budgets-fips.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://budgets-fips.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://budgets-fips.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://budgets-fips.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://budgets-fips.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://budgets-fips.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://budgets-fips.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://budgets-fips.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://budgets.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://budgets.{region}.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://budgets.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://budgets.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://budgets.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://budgets.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://budgets.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://budgets.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://budgets.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://budgets.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://budgets.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://budgets.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://budgets.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://budgets-fips.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://budgets-fips.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://budgets-fips.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://budgets-fips.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://budgets-fips.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://budgets-fips.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://budgets-fips.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://budgets-fips.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://budgets-fips.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://budgets-fips.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://budgets-fips.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://budgets-fips.api.amazonwebservices.eu",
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

const budgetsErrorBillingViewHealthStatusException = {
  name: "BillingViewHealthStatusException",
  retryable: null,
  schema: BillingViewHealthStatusException,
};

const budgetsErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const budgetsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const budgetsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const budgetsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const budgetsErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const budgetsErrorCreationLimitExceededException = {
  name: "CreationLimitExceededException",
  retryable: null,
  schema: CreationLimitExceededException,
};

const budgetsErrorDuplicateRecordException = {
  name: "DuplicateRecordException",
  retryable: null,
  schema: DuplicateRecordException,
};

const budgetsErrorInternalErrorException = {
  name: "InternalErrorException",
  retryable: null,
  schema: InternalErrorException,
};

const budgetsErrorResourceLockedException = {
  name: "ResourceLockedException",
  retryable: null,
  schema: ResourceLockedException,
};

const budgetsErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const budgetsErrorExpiredNextTokenException = {
  name: "ExpiredNextTokenException",
  retryable: null,
  schema: ExpiredNextTokenException,
};

const createBudgetOperation = () =>
  ({
    name: "CreateBudget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.CreateBudget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateBudgetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateBudgetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      budgetsErrorBillingViewHealthStatusException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorServiceQuotaExceededException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorCreationLimitExceededException,
      budgetsErrorDuplicateRecordException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const createBudgetActionOperation = () =>
  ({
    name: "CreateBudgetAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.CreateBudgetAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateBudgetActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateBudgetActionRequest,
    output: CreateBudgetActionResponse,
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorServiceQuotaExceededException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorCreationLimitExceededException,
      budgetsErrorDuplicateRecordException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const createNotificationOperation = () =>
  ({
    name: "CreateNotification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.CreateNotification",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateNotificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateNotificationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorCreationLimitExceededException,
      budgetsErrorDuplicateRecordException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const createSubscriberOperation = () =>
  ({
    name: "CreateSubscriber",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.CreateSubscriber",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateSubscriberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSubscriberRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorCreationLimitExceededException,
      budgetsErrorDuplicateRecordException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const deleteBudgetOperation = () =>
  ({
    name: "DeleteBudget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DeleteBudget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteBudgetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteBudgetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const deleteBudgetActionOperation = () =>
  ({
    name: "DeleteBudgetAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DeleteBudgetAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteBudgetActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteBudgetActionRequest,
    output: DeleteBudgetActionResponse,
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorResourceLockedException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const deleteNotificationOperation = () =>
  ({
    name: "DeleteNotification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DeleteNotification",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteNotificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteNotificationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const deleteSubscriberOperation = () =>
  ({
    name: "DeleteSubscriber",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DeleteSubscriber",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSubscriberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSubscriberRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeBudgetOperation = () =>
  ({
    name: "DescribeBudget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DescribeBudget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeBudgetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBudgetRequest,
    output: DescribeBudgetResponse,
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeBudgetActionOperation = () =>
  ({
    name: "DescribeBudgetAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DescribeBudgetAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeBudgetActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBudgetActionRequest,
    output: DescribeBudgetActionResponse,
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeBudgetActionHistoriesOperation = () =>
  ({
    name: "DescribeBudgetActionHistories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DescribeBudgetActionHistories",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeBudgetActionHistoriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBudgetActionHistoriesRequest,
    output: DescribeBudgetActionHistoriesResponse,
    errors: [
      budgetsErrorInvalidNextTokenException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeBudgetActionsForAccountOperation = () =>
  ({
    name: "DescribeBudgetActionsForAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DescribeBudgetActionsForAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeBudgetActionsForAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBudgetActionsForAccountRequest,
    output: DescribeBudgetActionsForAccountResponse,
    errors: [
      budgetsErrorInvalidNextTokenException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeBudgetActionsForBudgetOperation = () =>
  ({
    name: "DescribeBudgetActionsForBudget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DescribeBudgetActionsForBudget",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeBudgetActionsForBudgetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBudgetActionsForBudgetRequest,
    output: DescribeBudgetActionsForBudgetResponse,
    errors: [
      budgetsErrorInvalidNextTokenException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeBudgetNotificationsForAccountOperation = () =>
  ({
    name: "DescribeBudgetNotificationsForAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeBudgetNotificationsForAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBudgetNotificationsForAccountRequest,
    output: DescribeBudgetNotificationsForAccountResponse,
    errors: [
      budgetsErrorExpiredNextTokenException,
      budgetsErrorInvalidNextTokenException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeBudgetPerformanceHistoryOperation = () =>
  ({
    name: "DescribeBudgetPerformanceHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeBudgetPerformanceHistoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBudgetPerformanceHistoryRequest,
    output: DescribeBudgetPerformanceHistoryResponse,
    errors: [
      budgetsErrorBillingViewHealthStatusException,
      budgetsErrorExpiredNextTokenException,
      budgetsErrorInvalidNextTokenException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeBudgetSpendOperation = () =>
  ({
    name: "DescribeBudgetSpend",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DescribeBudgetSpend",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeBudgetSpendRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBudgetSpendRequest,
    output: DescribeBudgetSpendResponse,
    errors: [
      budgetsErrorExpiredNextTokenException,
      budgetsErrorInvalidNextTokenException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeBudgetSpendForPrincipalOperation = () =>
  ({
    name: "DescribeBudgetSpendForPrincipal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DescribeBudgetSpendForPrincipal",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeBudgetSpendForPrincipalRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBudgetSpendForPrincipalRequest,
    output: DescribeBudgetSpendForPrincipalResponse,
    errors: [
      budgetsErrorExpiredNextTokenException,
      budgetsErrorInvalidNextTokenException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeBudgetsOperation = () =>
  ({
    name: "DescribeBudgets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DescribeBudgets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeBudgetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBudgetsRequest,
    output: DescribeBudgetsResponse,
    errors: [
      budgetsErrorExpiredNextTokenException,
      budgetsErrorInvalidNextTokenException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeNotificationsForBudgetOperation = () =>
  ({
    name: "DescribeNotificationsForBudget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.DescribeNotificationsForBudget",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeNotificationsForBudgetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeNotificationsForBudgetRequest,
    output: DescribeNotificationsForBudgetResponse,
    errors: [
      budgetsErrorExpiredNextTokenException,
      budgetsErrorInvalidNextTokenException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const describeSubscribersForNotificationOperation = () =>
  ({
    name: "DescribeSubscribersForNotification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBudgetServiceGateway.DescribeSubscribersForNotification",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeSubscribersForNotificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSubscribersForNotificationRequest,
    output: DescribeSubscribersForNotificationResponse,
    errors: [
      budgetsErrorExpiredNextTokenException,
      budgetsErrorInvalidNextTokenException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const executeBudgetActionOperation = () =>
  ({
    name: "ExecuteBudgetAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.ExecuteBudgetAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ExecuteBudgetActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ExecuteBudgetActionRequest,
    output: ExecuteBudgetActionResponse,
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorResourceLockedException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorServiceQuotaExceededException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const updateBudgetOperation = () =>
  ({
    name: "UpdateBudget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.UpdateBudget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateBudgetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateBudgetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      budgetsErrorBillingViewHealthStatusException,
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorServiceQuotaExceededException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const updateBudgetActionOperation = () =>
  ({
    name: "UpdateBudgetAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.UpdateBudgetAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateBudgetActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateBudgetActionRequest,
    output: UpdateBudgetActionResponse,
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorResourceLockedException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const updateNotificationOperation = () =>
  ({
    name: "UpdateNotification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.UpdateNotification",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateNotificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateNotificationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorDuplicateRecordException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

const updateSubscriberOperation = () =>
  ({
    name: "UpdateSubscriber",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBudgetServiceGateway.UpdateSubscriber",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateSubscriberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSubscriberRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      budgetsErrorInvalidParameterException,
      budgetsErrorThrottlingException,
      budgetsErrorAccessDeniedException,
      budgetsErrorNotFoundException,
      budgetsErrorDuplicateRecordException,
      budgetsErrorInternalErrorException,
    ],
  }) as const;

/** Creates a budget and, if included, notifications and subscribers. Success means AWS accepted the request. */
export const makeCreateBudget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(createBudgetOperation()),
  );

/** Creates a budget action. */
export const makeCreateBudgetAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(createBudgetActionOperation()),
  );

/** Creates a notification. You must create the budget before you create the associated notification. Success means AWS accepted the request. */
export const makeCreateNotification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(createNotificationOperation()),
  );

/** Creates a subscriber. You must create the associated budget and notification before you create the subscriber. Success means AWS accepted the request. */
export const makeCreateSubscriber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(createSubscriberOperation()),
  );

/** Deletes a budget. You can delete your budget at any time. Success means AWS accepted the request. */
export const makeDeleteBudget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(deleteBudgetOperation()),
  );

/** Deletes a budget action. */
export const makeDeleteBudgetAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(deleteBudgetActionOperation()),
  );

/** Deletes a notification. Success means AWS accepted the request. */
export const makeDeleteNotification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(deleteNotificationOperation()),
  );

/** Deletes a subscriber. Success means AWS accepted the request. */
export const makeDeleteSubscriber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(deleteSubscriberOperation()),
  );

/** Describes a budget. */
export const makeDescribeBudget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(describeBudgetOperation()),
  );

/** Describes a budget action detail. */
export const makeDescribeBudgetAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(describeBudgetActionOperation()),
  );

/** Describes a budget action history detail. This call returns one page. Use describeBudgetActionHistoriesPages to read subsequent pages. */
export const makeDescribeBudgetActionHistories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(describeBudgetActionHistoriesOperation()),
  );

/** Describes all of the budget actions for an account. This call returns one page. Use describeBudgetActionsForAccountPages to read subsequent pages. */
export const makeDescribeBudgetActionsForAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeBudgetActionsForAccountOperation(),
    ),
  );

/** Describes all of the budget actions for a budget. This call returns one page. Use describeBudgetActionsForBudgetPages to read subsequent pages. */
export const makeDescribeBudgetActionsForBudget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeBudgetActionsForBudgetOperation(),
    ),
  );

/** Lists the budget names and notifications that are associated with an account. This call returns one page. Use describeBudgetNotificationsForAccountPages to read subsequent pages. */
export const makeDescribeBudgetNotificationsForAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeBudgetNotificationsForAccountOperation(),
    ),
  );

/** Describes the history for DAILY, MONTHLY, and QUARTERLY budgets. Budget history isn't available for ANNUAL budgets. This call returns one page. Use describeBudgetPerformanceHistoryPages to read subsequent pages. */
export const makeDescribeBudgetPerformanceHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeBudgetPerformanceHistoryOperation(),
    ),
  );

/** Describes the spend of a budget for the budget's current period. Use this operation with a budget that uses the PublicOnDemandCost or EstimatedContractedCost metric. This call returns one page. Use describeBudgetSpendPages to read subsequent pages. */
export const makeDescribeBudgetSpend = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(describeBudgetSpendOperation()),
  );

/** Describes one principal's spend in each user-based budget in the account, for each budget's current period. A user-based budget uses the PublicOnDemandCost or EstimatedContractedCost metric. This call returns one page. Use describeBudgetSpendForPrincipalPages to read subsequent pages. */
export const makeDescribeBudgetSpendForPrincipal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeBudgetSpendForPrincipalOperation(),
    ),
  );

/** Lists the budgets that are associated with an account. This call returns one page. Use describeBudgetsPages to read subsequent pages. */
export const makeDescribeBudgets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(describeBudgetsOperation()),
  );

/** Lists the notifications that are associated with a budget. This call returns one page. Use describeNotificationsForBudgetPages to read subsequent pages. */
export const makeDescribeNotificationsForBudget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeNotificationsForBudgetOperation(),
    ),
  );

/** Lists the subscribers that are associated with a notification. This call returns one page. Use describeSubscribersForNotificationPages to read subsequent pages. */
export const makeDescribeSubscribersForNotification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeSubscribersForNotificationOperation(),
    ),
  );

/** Executes a budget action. */
export const makeExecuteBudgetAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(executeBudgetActionOperation()),
  );

/** Lists tags associated with a budget or budget action resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(listTagsForResourceOperation()),
  );

/** Creates tags for a budget or budget action resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(tagResourceOperation()),
  );

/** Deletes tags associated with a budget or budget action resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(untagResourceOperation()),
  );

/** Updates a budget. You can change every part of a budget except for the budgetName and the calculatedSpend. When you modify a budget, the calculatedSpend drops to zero until Amazon Web Services has new usage data to use for forecasting. Success means AWS accepted the request. */
export const makeUpdateBudget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(updateBudgetOperation()),
  );

/** Updates a budget action. */
export const makeUpdateBudgetAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(updateBudgetActionOperation()),
  );

/** Updates a notification. Success means AWS accepted the request. */
export const makeUpdateNotification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(updateNotificationOperation()),
  );

/** Updates a subscriber. Success means AWS accepted the request. */
export const makeUpdateSubscriber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(updateSubscriberOperation()),
  );

/** The makeBudgetsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBudgetsClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(budgetsService);
  const bindOperationPages = aws.bindOperationPages(budgetsService);
  const describeBudgetActionHistoriesOperationDefinition =
    describeBudgetActionHistoriesOperation();
  const describeBudgetActionsForAccountOperationDefinition =
    describeBudgetActionsForAccountOperation();
  const describeBudgetActionsForBudgetOperationDefinition =
    describeBudgetActionsForBudgetOperation();
  const describeBudgetNotificationsForAccountOperationDefinition =
    describeBudgetNotificationsForAccountOperation();
  const describeBudgetPerformanceHistoryOperationDefinition =
    describeBudgetPerformanceHistoryOperation();
  const describeBudgetSpendOperationDefinition = describeBudgetSpendOperation();
  const describeBudgetSpendForPrincipalOperationDefinition =
    describeBudgetSpendForPrincipalOperation();
  const describeBudgetsOperationDefinition = describeBudgetsOperation();
  const describeNotificationsForBudgetOperationDefinition =
    describeNotificationsForBudgetOperation();
  const describeSubscribersForNotificationOperationDefinition =
    describeSubscribersForNotificationOperation();
  return {
    /** Creates a budget and, if included, notifications and subscribers. Success means AWS accepted the request. */
    createBudget: bindOperation(createBudgetOperation()),
    /** Creates a budget action. */
    createBudgetAction: bindOperation(createBudgetActionOperation()),
    /** Creates a notification. You must create the budget before you create the associated notification. Success means AWS accepted the request. */
    createNotification: bindOperation(createNotificationOperation()),
    /** Creates a subscriber. You must create the associated budget and notification before you create the subscriber. Success means AWS accepted the request. */
    createSubscriber: bindOperation(createSubscriberOperation()),
    /** Deletes a budget. You can delete your budget at any time. Success means AWS accepted the request. */
    deleteBudget: bindOperation(deleteBudgetOperation()),
    /** Deletes a budget action. */
    deleteBudgetAction: bindOperation(deleteBudgetActionOperation()),
    /** Deletes a notification. Success means AWS accepted the request. */
    deleteNotification: bindOperation(deleteNotificationOperation()),
    /** Deletes a subscriber. Success means AWS accepted the request. */
    deleteSubscriber: bindOperation(deleteSubscriberOperation()),
    /** Describes a budget. */
    describeBudget: bindOperation(describeBudgetOperation()),
    /** Describes a budget action detail. */
    describeBudgetAction: bindOperation(describeBudgetActionOperation()),
    /** Describes a budget action history detail. This call returns one page. Use describeBudgetActionHistoriesPages to read subsequent pages. */
    describeBudgetActionHistories: bindOperation(
      describeBudgetActionHistoriesOperationDefinition,
    ),
    /** Describes all of the budget actions for an account. This call returns one page. Use describeBudgetActionsForAccountPages to read subsequent pages. */
    describeBudgetActionsForAccount: bindOperation(
      describeBudgetActionsForAccountOperationDefinition,
    ),
    /** Describes all of the budget actions for a budget. This call returns one page. Use describeBudgetActionsForBudgetPages to read subsequent pages. */
    describeBudgetActionsForBudget: bindOperation(
      describeBudgetActionsForBudgetOperationDefinition,
    ),
    /** Lists the budget names and notifications that are associated with an account. This call returns one page. Use describeBudgetNotificationsForAccountPages to read subsequent pages. */
    describeBudgetNotificationsForAccount: bindOperation(
      describeBudgetNotificationsForAccountOperationDefinition,
    ),
    /** Describes the history for DAILY, MONTHLY, and QUARTERLY budgets. Budget history isn't available for ANNUAL budgets. This call returns one page. Use describeBudgetPerformanceHistoryPages to read subsequent pages. */
    describeBudgetPerformanceHistory: bindOperation(
      describeBudgetPerformanceHistoryOperationDefinition,
    ),
    /** Describes the spend of a budget for the budget's current period. Use this operation with a budget that uses the PublicOnDemandCost or EstimatedContractedCost metric. This call returns one page. Use describeBudgetSpendPages to read subsequent pages. */
    describeBudgetSpend: bindOperation(describeBudgetSpendOperationDefinition),
    /** Describes one principal's spend in each user-based budget in the account, for each budget's current period. A user-based budget uses the PublicOnDemandCost or EstimatedContractedCost metric. This call returns one page. Use describeBudgetSpendForPrincipalPages to read subsequent pages. */
    describeBudgetSpendForPrincipal: bindOperation(
      describeBudgetSpendForPrincipalOperationDefinition,
    ),
    /** Lists the budgets that are associated with an account. This call returns one page. Use describeBudgetsPages to read subsequent pages. */
    describeBudgets: bindOperation(describeBudgetsOperationDefinition),
    /** Lists the notifications that are associated with a budget. This call returns one page. Use describeNotificationsForBudgetPages to read subsequent pages. */
    describeNotificationsForBudget: bindOperation(
      describeNotificationsForBudgetOperationDefinition,
    ),
    /** Lists the subscribers that are associated with a notification. This call returns one page. Use describeSubscribersForNotificationPages to read subsequent pages. */
    describeSubscribersForNotification: bindOperation(
      describeSubscribersForNotificationOperationDefinition,
    ),
    /** Executes a budget action. */
    executeBudgetAction: bindOperation(executeBudgetActionOperation()),
    /** Lists tags associated with a budget or budget action resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Creates tags for a budget or budget action resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes tags associated with a budget or budget action resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates a budget. You can change every part of a budget except for the budgetName and the calculatedSpend. When you modify a budget, the calculatedSpend drops to zero until Amazon Web Services has new usage data to use for forecasting. Success means AWS accepted the request. */
    updateBudget: bindOperation(updateBudgetOperation()),
    /** Updates a budget action. */
    updateBudgetAction: bindOperation(updateBudgetActionOperation()),
    /** Updates a notification. Success means AWS accepted the request. */
    updateNotification: bindOperation(updateNotificationOperation()),
    /** Updates a subscriber. Success means AWS accepted the request. */
    updateSubscriber: bindOperation(updateSubscriberOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBudgetActionHistoriesPages: bindOperationPages(
      describeBudgetActionHistoriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBudgetActionsForAccountPages: bindOperationPages(
      describeBudgetActionsForAccountOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBudgetActionsForBudgetPages: bindOperationPages(
      describeBudgetActionsForBudgetOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBudgetNotificationsForAccountPages: bindOperationPages(
      describeBudgetNotificationsForAccountOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBudgetPerformanceHistoryPages: bindOperationPages(
      describeBudgetPerformanceHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBudgetSpendPages: bindOperationPages(
      describeBudgetSpendOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBudgetSpendForPrincipalPages: bindOperationPages(
      describeBudgetSpendForPrincipalOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBudgetsPages: bindOperationPages(
      describeBudgetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNotificationsForBudgetPages: bindOperationPages(
      describeNotificationsForBudgetOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSubscribersForNotificationPages: bindOperationPages(
      describeSubscribersForNotificationOperationDefinition,
    ),
  };
});
