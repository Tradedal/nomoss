import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BillingViewHealthStatusException as Schemas_BillingViewHealthStatusException,
  CreateBudgetActionRequest as Schemas_CreateBudgetActionRequest,
  CreateBudgetActionResponse as Schemas_CreateBudgetActionResponse,
  CreateBudgetRequest as Schemas_CreateBudgetRequest,
  CreateNotificationRequest as Schemas_CreateNotificationRequest,
  CreateSubscriberRequest as Schemas_CreateSubscriberRequest,
  CreationLimitExceededException as Schemas_CreationLimitExceededException,
  DeleteBudgetActionRequest as Schemas_DeleteBudgetActionRequest,
  DeleteBudgetActionResponse as Schemas_DeleteBudgetActionResponse,
  DeleteBudgetRequest as Schemas_DeleteBudgetRequest,
  DeleteNotificationRequest as Schemas_DeleteNotificationRequest,
  DeleteSubscriberRequest as Schemas_DeleteSubscriberRequest,
  DescribeBudgetActionHistoriesRequest as Schemas_DescribeBudgetActionHistoriesRequest,
  DescribeBudgetActionHistoriesResponse as Schemas_DescribeBudgetActionHistoriesResponse,
  DescribeBudgetActionRequest as Schemas_DescribeBudgetActionRequest,
  DescribeBudgetActionResponse as Schemas_DescribeBudgetActionResponse,
  DescribeBudgetActionsForAccountRequest as Schemas_DescribeBudgetActionsForAccountRequest,
  DescribeBudgetActionsForAccountResponse as Schemas_DescribeBudgetActionsForAccountResponse,
  DescribeBudgetActionsForBudgetRequest as Schemas_DescribeBudgetActionsForBudgetRequest,
  DescribeBudgetActionsForBudgetResponse as Schemas_DescribeBudgetActionsForBudgetResponse,
  DescribeBudgetNotificationsForAccountRequest as Schemas_DescribeBudgetNotificationsForAccountRequest,
  DescribeBudgetNotificationsForAccountResponse as Schemas_DescribeBudgetNotificationsForAccountResponse,
  DescribeBudgetPerformanceHistoryRequest as Schemas_DescribeBudgetPerformanceHistoryRequest,
  DescribeBudgetPerformanceHistoryResponse as Schemas_DescribeBudgetPerformanceHistoryResponse,
  DescribeBudgetRequest as Schemas_DescribeBudgetRequest,
  DescribeBudgetResponse as Schemas_DescribeBudgetResponse,
  DescribeBudgetsRequest as Schemas_DescribeBudgetsRequest,
  DescribeBudgetsResponse as Schemas_DescribeBudgetsResponse,
  DescribeNotificationsForBudgetRequest as Schemas_DescribeNotificationsForBudgetRequest,
  DescribeNotificationsForBudgetResponse as Schemas_DescribeNotificationsForBudgetResponse,
  DescribeSubscribersForNotificationRequest as Schemas_DescribeSubscribersForNotificationRequest,
  DescribeSubscribersForNotificationResponse as Schemas_DescribeSubscribersForNotificationResponse,
  DuplicateRecordException as Schemas_DuplicateRecordException,
  ExecuteBudgetActionRequest as Schemas_ExecuteBudgetActionRequest,
  ExecuteBudgetActionResponse as Schemas_ExecuteBudgetActionResponse,
  ExpiredNextTokenException as Schemas_ExpiredNextTokenException,
  InternalErrorException as Schemas_InternalErrorException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  InvalidParameterException as Schemas_InvalidParameterException,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  NotFoundException as Schemas_NotFoundException,
  ResourceLockedException as Schemas_ResourceLockedException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateBudgetActionRequest as Schemas_UpdateBudgetActionRequest,
  UpdateBudgetActionResponse as Schemas_UpdateBudgetActionResponse,
  UpdateBudgetRequest as Schemas_UpdateBudgetRequest,
  UpdateNotificationRequest as Schemas_UpdateNotificationRequest,
  UpdateSubscriberRequest as Schemas_UpdateSubscriberRequest,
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
  schema: Schemas_BillingViewHealthStatusException,
};

const budgetsErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const budgetsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const budgetsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const budgetsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const budgetsErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const budgetsErrorCreationLimitExceededException = {
  name: "CreationLimitExceededException",
  retryable: null,
  schema: Schemas_CreationLimitExceededException,
};

const budgetsErrorDuplicateRecordException = {
  name: "DuplicateRecordException",
  retryable: null,
  schema: Schemas_DuplicateRecordException,
};

const budgetsErrorInternalErrorException = {
  name: "InternalErrorException",
  retryable: null,
  schema: Schemas_InternalErrorException,
};

const budgetsErrorResourceLockedException = {
  name: "ResourceLockedException",
  retryable: null,
  schema: Schemas_ResourceLockedException,
};

const budgetsErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const budgetsErrorExpiredNextTokenException = {
  name: "ExpiredNextTokenException",
  retryable: null,
  schema: Schemas_ExpiredNextTokenException,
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
      payload: Schemas_CreateBudgetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateBudgetRequest,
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
      payload: Schemas_CreateBudgetActionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateBudgetActionRequest,
    output: Schemas_CreateBudgetActionResponse,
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
      payload: Schemas_CreateNotificationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateNotificationRequest,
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
      payload: Schemas_CreateSubscriberRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSubscriberRequest,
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
      payload: Schemas_DeleteBudgetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteBudgetRequest,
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
      payload: Schemas_DeleteBudgetActionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteBudgetActionRequest,
    output: Schemas_DeleteBudgetActionResponse,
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
      payload: Schemas_DeleteNotificationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteNotificationRequest,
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
      payload: Schemas_DeleteSubscriberRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSubscriberRequest,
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
      payload: Schemas_DescribeBudgetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBudgetRequest,
    output: Schemas_DescribeBudgetResponse,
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
      payload: Schemas_DescribeBudgetActionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBudgetActionRequest,
    output: Schemas_DescribeBudgetActionResponse,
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
      payload: Schemas_DescribeBudgetActionHistoriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBudgetActionHistoriesRequest,
    output: Schemas_DescribeBudgetActionHistoriesResponse,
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
      payload: Schemas_DescribeBudgetActionsForAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBudgetActionsForAccountRequest,
    output: Schemas_DescribeBudgetActionsForAccountResponse,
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
      payload: Schemas_DescribeBudgetActionsForBudgetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBudgetActionsForBudgetRequest,
    output: Schemas_DescribeBudgetActionsForBudgetResponse,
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
      payload: Schemas_DescribeBudgetNotificationsForAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBudgetNotificationsForAccountRequest,
    output: Schemas_DescribeBudgetNotificationsForAccountResponse,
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
      payload: Schemas_DescribeBudgetPerformanceHistoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBudgetPerformanceHistoryRequest,
    output: Schemas_DescribeBudgetPerformanceHistoryResponse,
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
      payload: Schemas_DescribeBudgetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBudgetsRequest,
    output: Schemas_DescribeBudgetsResponse,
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
      payload: Schemas_DescribeNotificationsForBudgetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeNotificationsForBudgetRequest,
    output: Schemas_DescribeNotificationsForBudgetResponse,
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
      payload: Schemas_DescribeSubscribersForNotificationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSubscribersForNotificationRequest,
    output: Schemas_DescribeSubscribersForNotificationResponse,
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
      payload: Schemas_ExecuteBudgetActionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ExecuteBudgetActionRequest,
    output: Schemas_ExecuteBudgetActionResponse,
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
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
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
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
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
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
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
      payload: Schemas_UpdateBudgetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateBudgetRequest,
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
      payload: Schemas_UpdateBudgetActionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateBudgetActionRequest,
    output: Schemas_UpdateBudgetActionResponse,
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
      payload: Schemas_UpdateNotificationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateNotificationRequest,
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
      payload: Schemas_UpdateSubscriberRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateSubscriberRequest,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(createBudgetOperation()),
  );

/** Creates a budget action. */
export const makeCreateBudgetAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(createBudgetActionOperation()),
  );

/** Creates a notification. You must create the budget before you create the associated notification. Success means AWS accepted the request. */
export const makeCreateNotification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(createNotificationOperation()),
  );

/** Creates a subscriber. You must create the associated budget and notification before you create the subscriber. Success means AWS accepted the request. */
export const makeCreateSubscriber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(createSubscriberOperation()),
  );

/** Deletes a budget. You can delete your budget at any time. Success means AWS accepted the request. */
export const makeDeleteBudget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(deleteBudgetOperation()),
  );

/** Deletes a budget action. */
export const makeDeleteBudgetAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(deleteBudgetActionOperation()),
  );

/** Deletes a notification. Success means AWS accepted the request. */
export const makeDeleteNotification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(deleteNotificationOperation()),
  );

/** Deletes a subscriber. Success means AWS accepted the request. */
export const makeDeleteSubscriber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(deleteSubscriberOperation()),
  );

/** Describes a budget. */
export const makeDescribeBudget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(describeBudgetOperation()),
  );

/** Describes a budget action detail. */
export const makeDescribeBudgetAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(describeBudgetActionOperation()),
  );

/** Describes a budget action history detail. This call returns one page. Use describeBudgetActionHistoriesPages to read subsequent pages. */
export const makeDescribeBudgetActionHistories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(describeBudgetActionHistoriesOperation()),
  );

/** Describes all of the budget actions for an account. This call returns one page. Use describeBudgetActionsForAccountPages to read subsequent pages. */
export const makeDescribeBudgetActionsForAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeBudgetActionsForAccountOperation(),
    ),
  );

/** Describes all of the budget actions for a budget. This call returns one page. Use describeBudgetActionsForBudgetPages to read subsequent pages. */
export const makeDescribeBudgetActionsForBudget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeBudgetActionsForBudgetOperation(),
    ),
  );

/** Lists the budget names and notifications that are associated with an account. This call returns one page. Use describeBudgetNotificationsForAccountPages to read subsequent pages. */
export const makeDescribeBudgetNotificationsForAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeBudgetNotificationsForAccountOperation(),
    ),
  );

/** Describes the history for DAILY, MONTHLY, and QUARTERLY budgets. Budget history isn't available for ANNUAL budgets. This call returns one page. Use describeBudgetPerformanceHistoryPages to read subsequent pages. */
export const makeDescribeBudgetPerformanceHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeBudgetPerformanceHistoryOperation(),
    ),
  );

/** Lists the budgets that are associated with an account. This call returns one page. Use describeBudgetsPages to read subsequent pages. */
export const makeDescribeBudgets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(describeBudgetsOperation()),
  );

/** Lists the notifications that are associated with a budget. This call returns one page. Use describeNotificationsForBudgetPages to read subsequent pages. */
export const makeDescribeNotificationsForBudget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeNotificationsForBudgetOperation(),
    ),
  );

/** Lists the subscribers that are associated with a notification. This call returns one page. Use describeSubscribersForNotificationPages to read subsequent pages. */
export const makeDescribeSubscribersForNotification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(
      describeSubscribersForNotificationOperation(),
    ),
  );

/** Executes a budget action. */
export const makeExecuteBudgetAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(executeBudgetActionOperation()),
  );

/** Lists tags associated with a budget or budget action resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(listTagsForResourceOperation()),
  );

/** Creates tags for a budget or budget action resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(tagResourceOperation()),
  );

/** Deletes tags associated with a budget or budget action resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(untagResourceOperation()),
  );

/** Updates a budget. You can change every part of a budget except for the budgetName and the calculatedSpend. When you modify a budget, the calculatedSpend drops to zero until Amazon Web Services has new usage data to use for forecasting. Success means AWS accepted the request. */
export const makeUpdateBudget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(updateBudgetOperation()),
  );

/** Updates a budget action. */
export const makeUpdateBudgetAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(updateBudgetActionOperation()),
  );

/** Updates a notification. Success means AWS accepted the request. */
export const makeUpdateNotification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(updateNotificationOperation()),
  );

/** Updates a subscriber. Success means AWS accepted the request. */
export const makeUpdateSubscriber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(budgetsService)(updateSubscriberOperation()),
  );

/** The makeBudgetsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBudgetsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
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
  },
);
