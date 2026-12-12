import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptQualificationRequestRequest as Schemas_AcceptQualificationRequestRequest,
  ApproveAssignmentRequest as Schemas_ApproveAssignmentRequest,
  AssociateQualificationWithWorkerRequest as Schemas_AssociateQualificationWithWorkerRequest,
  CreateAdditionalAssignmentsForHITRequest as Schemas_CreateAdditionalAssignmentsForHITRequest,
  CreateHITRequest as Schemas_CreateHITRequest,
  CreateHITResponse as Schemas_CreateHITResponse,
  CreateHITTypeRequest as Schemas_CreateHITTypeRequest,
  CreateHITTypeResponse as Schemas_CreateHITTypeResponse,
  CreateHITWithHITTypeRequest as Schemas_CreateHITWithHITTypeRequest,
  CreateHITWithHITTypeResponse as Schemas_CreateHITWithHITTypeResponse,
  CreateQualificationTypeRequest as Schemas_CreateQualificationTypeRequest,
  CreateQualificationTypeResponse as Schemas_CreateQualificationTypeResponse,
  CreateWorkerBlockRequest as Schemas_CreateWorkerBlockRequest,
  DeleteHITRequest as Schemas_DeleteHITRequest,
  DeleteQualificationTypeRequest as Schemas_DeleteQualificationTypeRequest,
  DeleteWorkerBlockRequest as Schemas_DeleteWorkerBlockRequest,
  DisassociateQualificationFromWorkerRequest as Schemas_DisassociateQualificationFromWorkerRequest,
  GetAccountBalanceRequest as Schemas_GetAccountBalanceRequest,
  GetAccountBalanceResponse as Schemas_GetAccountBalanceResponse,
  GetAssignmentRequest as Schemas_GetAssignmentRequest,
  GetAssignmentResponse as Schemas_GetAssignmentResponse,
  GetFileUploadURLRequest as Schemas_GetFileUploadURLRequest,
  GetFileUploadURLResponse as Schemas_GetFileUploadURLResponse,
  GetHITRequest as Schemas_GetHITRequest,
  GetHITResponse as Schemas_GetHITResponse,
  GetQualificationScoreRequest as Schemas_GetQualificationScoreRequest,
  GetQualificationScoreResponse as Schemas_GetQualificationScoreResponse,
  GetQualificationTypeRequest as Schemas_GetQualificationTypeRequest,
  GetQualificationTypeResponse as Schemas_GetQualificationTypeResponse,
  ListAssignmentsForHITRequest as Schemas_ListAssignmentsForHITRequest,
  ListAssignmentsForHITResponse as Schemas_ListAssignmentsForHITResponse,
  ListBonusPaymentsRequest as Schemas_ListBonusPaymentsRequest,
  ListBonusPaymentsResponse as Schemas_ListBonusPaymentsResponse,
  ListHITsForQualificationTypeRequest as Schemas_ListHITsForQualificationTypeRequest,
  ListHITsForQualificationTypeResponse as Schemas_ListHITsForQualificationTypeResponse,
  ListHITsRequest as Schemas_ListHITsRequest,
  ListHITsResponse as Schemas_ListHITsResponse,
  ListQualificationRequestsRequest as Schemas_ListQualificationRequestsRequest,
  ListQualificationRequestsResponse as Schemas_ListQualificationRequestsResponse,
  ListQualificationTypesRequest as Schemas_ListQualificationTypesRequest,
  ListQualificationTypesResponse as Schemas_ListQualificationTypesResponse,
  ListReviewableHITsRequest as Schemas_ListReviewableHITsRequest,
  ListReviewableHITsResponse as Schemas_ListReviewableHITsResponse,
  ListReviewPolicyResultsForHITRequest as Schemas_ListReviewPolicyResultsForHITRequest,
  ListReviewPolicyResultsForHITResponse as Schemas_ListReviewPolicyResultsForHITResponse,
  ListWorkerBlocksRequest as Schemas_ListWorkerBlocksRequest,
  ListWorkerBlocksResponse as Schemas_ListWorkerBlocksResponse,
  ListWorkersWithQualificationTypeRequest as Schemas_ListWorkersWithQualificationTypeRequest,
  ListWorkersWithQualificationTypeResponse as Schemas_ListWorkersWithQualificationTypeResponse,
  NotifyWorkersRequest as Schemas_NotifyWorkersRequest,
  NotifyWorkersResponse as Schemas_NotifyWorkersResponse,
  RejectAssignmentRequest as Schemas_RejectAssignmentRequest,
  RejectQualificationRequestRequest as Schemas_RejectQualificationRequestRequest,
  RequestError as Schemas_RequestError,
  SendBonusRequest as Schemas_SendBonusRequest,
  SendTestEventNotificationRequest as Schemas_SendTestEventNotificationRequest,
  ServiceFault as Schemas_ServiceFault,
  UpdateExpirationForHITRequest as Schemas_UpdateExpirationForHITRequest,
  UpdateHITReviewStatusRequest as Schemas_UpdateHITReviewStatusRequest,
  UpdateHITTypeOfHITRequest as Schemas_UpdateHITTypeOfHITRequest,
  UpdateNotificationSettingsRequest as Schemas_UpdateNotificationSettingsRequest,
  UpdateQualificationTypeRequest as Schemas_UpdateQualificationTypeRequest,
  UpdateQualificationTypeResponse as Schemas_UpdateQualificationTypeResponse,
} from "./schemas.js";

export const mTurkService: AwsServiceDefinition = {
  service: "com.amazonaws.mturk#MTurkRequesterServiceV20170117",
  version: "2017-01-17",
  protocol: "awsJson1_1",
  signingName: "mturk-requester",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mturk-requester.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mturk-requester.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mturk-requester.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mturk-requester.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mturk-requester.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mturk-requester.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mturk-requester-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mturk-requester-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mturk-requester-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mturk-requester-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mturk-requester-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mturk-requester-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mturk-requester.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mturk-requester.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mturk-requester.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mturk-requester.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mturk-requester.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mturk-requester.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mturk-requester-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mturk-requester-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mturk-requester-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mturk-requester-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mturk-requester-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mturk-requester-fips.{region}.api.amazonwebservices.eu",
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

const mTurkErrorRequestError = {
  name: "RequestError",
  code: "RequestError",
  retryable: null,
  schema: Schemas_RequestError,
};

const mTurkErrorServiceFault = {
  name: "ServiceFault",
  code: "ServiceFault",
  retryable: null,
  schema: Schemas_ServiceFault,
};

const acceptQualificationRequestOperation = () =>
  ({
    name: "AcceptQualificationRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MTurkRequesterServiceV20170117.AcceptQualificationRequest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AcceptQualificationRequestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AcceptQualificationRequestRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const approveAssignmentOperation = () =>
  ({
    name: "ApproveAssignment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.ApproveAssignment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ApproveAssignmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ApproveAssignmentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const associateQualificationWithWorkerOperation = () =>
  ({
    name: "AssociateQualificationWithWorker",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MTurkRequesterServiceV20170117.AssociateQualificationWithWorker",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateQualificationWithWorkerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateQualificationWithWorkerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const createAdditionalAssignmentsForHITOperation = () =>
  ({
    name: "CreateAdditionalAssignmentsForHIT",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAdditionalAssignmentsForHITRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAdditionalAssignmentsForHITRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const createHITOperation = () =>
  ({
    name: "CreateHIT",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.CreateHIT",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateHITRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateHITRequest,
    output: Schemas_CreateHITResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const createHITTypeOperation = () =>
  ({
    name: "CreateHITType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.CreateHITType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateHITTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateHITTypeRequest,
    output: Schemas_CreateHITTypeResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const createHITWithHITTypeOperation = () =>
  ({
    name: "CreateHITWithHITType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.CreateHITWithHITType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateHITWithHITTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateHITWithHITTypeRequest,
    output: Schemas_CreateHITWithHITTypeResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const createQualificationTypeOperation = () =>
  ({
    name: "CreateQualificationType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.CreateQualificationType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateQualificationTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateQualificationTypeRequest,
    output: Schemas_CreateQualificationTypeResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const createWorkerBlockOperation = () =>
  ({
    name: "CreateWorkerBlock",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.CreateWorkerBlock",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWorkerBlockRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWorkerBlockRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const deleteHITOperation = () =>
  ({
    name: "DeleteHIT",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.DeleteHIT",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteHITRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteHITRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const deleteQualificationTypeOperation = () =>
  ({
    name: "DeleteQualificationType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.DeleteQualificationType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteQualificationTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteQualificationTypeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const deleteWorkerBlockOperation = () =>
  ({
    name: "DeleteWorkerBlock",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.DeleteWorkerBlock",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWorkerBlockRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWorkerBlockRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const disassociateQualificationFromWorkerOperation = () =>
  ({
    name: "DisassociateQualificationFromWorker",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateQualificationFromWorkerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateQualificationFromWorkerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const getAccountBalanceOperation = () =>
  ({
    name: "GetAccountBalance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.GetAccountBalance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAccountBalanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAccountBalanceRequest,
    output: Schemas_GetAccountBalanceResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const getAssignmentOperation = () =>
  ({
    name: "GetAssignment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.GetAssignment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAssignmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAssignmentRequest,
    output: Schemas_GetAssignmentResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const getFileUploadURLOperation = () =>
  ({
    name: "GetFileUploadURL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.GetFileUploadURL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetFileUploadURLRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetFileUploadURLRequest,
    output: Schemas_GetFileUploadURLResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const getHITOperation = () =>
  ({
    name: "GetHIT",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.GetHIT",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetHITRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetHITRequest,
    output: Schemas_GetHITResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const getQualificationScoreOperation = () =>
  ({
    name: "GetQualificationScore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.GetQualificationScore",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetQualificationScoreRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetQualificationScoreRequest,
    output: Schemas_GetQualificationScoreResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const getQualificationTypeOperation = () =>
  ({
    name: "GetQualificationType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.GetQualificationType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetQualificationTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetQualificationTypeRequest,
    output: Schemas_GetQualificationTypeResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const listAssignmentsForHITOperation = () =>
  ({
    name: "ListAssignmentsForHIT",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.ListAssignmentsForHIT",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAssignmentsForHITRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAssignmentsForHITRequest,
    output: Schemas_ListAssignmentsForHITResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const listBonusPaymentsOperation = () =>
  ({
    name: "ListBonusPayments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.ListBonusPayments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListBonusPaymentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListBonusPaymentsRequest,
    output: Schemas_ListBonusPaymentsResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const listHITsOperation = () =>
  ({
    name: "ListHITs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.ListHITs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListHITsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListHITsRequest,
    output: Schemas_ListHITsResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const listHITsForQualificationTypeOperation = () =>
  ({
    name: "ListHITsForQualificationType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MTurkRequesterServiceV20170117.ListHITsForQualificationType",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListHITsForQualificationTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListHITsForQualificationTypeRequest,
    output: Schemas_ListHITsForQualificationTypeResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const listQualificationRequestsOperation = () =>
  ({
    name: "ListQualificationRequests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MTurkRequesterServiceV20170117.ListQualificationRequests",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListQualificationRequestsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListQualificationRequestsRequest,
    output: Schemas_ListQualificationRequestsResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const listQualificationTypesOperation = () =>
  ({
    name: "ListQualificationTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.ListQualificationTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListQualificationTypesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListQualificationTypesRequest,
    output: Schemas_ListQualificationTypesResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const listReviewPolicyResultsForHITOperation = () =>
  ({
    name: "ListReviewPolicyResultsForHIT",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListReviewPolicyResultsForHITRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListReviewPolicyResultsForHITRequest,
    output: Schemas_ListReviewPolicyResultsForHITResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const listReviewableHITsOperation = () =>
  ({
    name: "ListReviewableHITs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.ListReviewableHITs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListReviewableHITsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListReviewableHITsRequest,
    output: Schemas_ListReviewableHITsResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const listWorkerBlocksOperation = () =>
  ({
    name: "ListWorkerBlocks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.ListWorkerBlocks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkerBlocksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListWorkerBlocksRequest,
    output: Schemas_ListWorkerBlocksResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const listWorkersWithQualificationTypeOperation = () =>
  ({
    name: "ListWorkersWithQualificationType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MTurkRequesterServiceV20170117.ListWorkersWithQualificationType",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkersWithQualificationTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListWorkersWithQualificationTypeRequest,
    output: Schemas_ListWorkersWithQualificationTypeResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const notifyWorkersOperation = () =>
  ({
    name: "NotifyWorkers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.NotifyWorkers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_NotifyWorkersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_NotifyWorkersRequest,
    output: Schemas_NotifyWorkersResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const rejectAssignmentOperation = () =>
  ({
    name: "RejectAssignment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.RejectAssignment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RejectAssignmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RejectAssignmentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const rejectQualificationRequestOperation = () =>
  ({
    name: "RejectQualificationRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MTurkRequesterServiceV20170117.RejectQualificationRequest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RejectQualificationRequestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RejectQualificationRequestRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const sendBonusOperation = () =>
  ({
    name: "SendBonus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.SendBonus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SendBonusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SendBonusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const sendTestEventNotificationOperation = () =>
  ({
    name: "SendTestEventNotification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MTurkRequesterServiceV20170117.SendTestEventNotification",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SendTestEventNotificationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SendTestEventNotificationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const updateExpirationForHITOperation = () =>
  ({
    name: "UpdateExpirationForHIT",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.UpdateExpirationForHIT",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateExpirationForHITRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateExpirationForHITRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const updateHITReviewStatusOperation = () =>
  ({
    name: "UpdateHITReviewStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.UpdateHITReviewStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateHITReviewStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateHITReviewStatusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const updateHITTypeOfHITOperation = () =>
  ({
    name: "UpdateHITTypeOfHIT",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateHITTypeOfHITRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateHITTypeOfHITRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const updateNotificationSettingsOperation = () =>
  ({
    name: "UpdateNotificationSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MTurkRequesterServiceV20170117.UpdateNotificationSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateNotificationSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateNotificationSettingsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

const updateQualificationTypeOperation = () =>
  ({
    name: "UpdateQualificationType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MTurkRequesterServiceV20170117.UpdateQualificationType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateQualificationTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateQualificationTypeRequest,
    output: Schemas_UpdateQualificationTypeResponse,
    errors: [mTurkErrorRequestError, mTurkErrorServiceFault],
  }) as const;

/** The AcceptQualificationRequest operation approves a Worker's request for a Qualification. Success means AWS accepted the request. */
export const makeAcceptQualificationRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(acceptQualificationRequestOperation()),
  );

/** The ApproveAssignment operation approves the results of a completed assignment. Success means AWS accepted the request. */
export const makeApproveAssignment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(approveAssignmentOperation()),
  );

/** The AssociateQualificationWithWorker operation gives a Worker a Qualification. AssociateQualificationWithWorker does not require that the Worker submit a Qualification request. It gives the Qualification directly to the Worker. Success means AWS accepted the request. */
export const makeAssociateQualificationWithWorker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(
      associateQualificationWithWorkerOperation(),
    ),
  );

/** The CreateAdditionalAssignmentsForHIT operation increases the maximum number of assignments of an existing HIT. Success means AWS accepted the request. */
export const makeCreateAdditionalAssignmentsForHIT = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(
      createAdditionalAssignmentsForHITOperation(),
    ),
  );

/** The CreateHIT operation creates a new Human Intelligence Task (HIT). The new HIT is made available for Workers to find and accept on the Amazon Mechanical Turk website. */
export const makeCreateHIT = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(createHITOperation()),
  );

/** The CreateHITType operation creates a new HIT type. This operation allows you to define a standard set of HIT properties to use when creating HITs. If you register a HIT type with values that match an existing HIT type, the HIT type ID of the existing type will be returned. */
export const makeCreateHITType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(createHITTypeOperation()),
  );

/** The CreateHITWithHITType operation creates a new Human Intelligence Task (HIT) using an existing HITTypeID generated by the CreateHITType operation. */
export const makeCreateHITWithHITType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(createHITWithHITTypeOperation()),
  );

/** The CreateQualificationType operation creates a new Qualification type, which is represented by a QualificationType data structure. */
export const makeCreateQualificationType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(createQualificationTypeOperation()),
  );

/** The CreateWorkerBlock operation allows you to prevent a Worker from working on your HITs. For example, you can block a Worker who is producing poor quality work. You can block up to 100,000 Workers. Success means AWS accepted the request. */
export const makeCreateWorkerBlock = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(createWorkerBlockOperation()),
  );

/** The DeleteHIT operation is used to delete HIT that is no longer needed. Only the Requester who created the HIT can delete it. Success means AWS accepted the request. */
export const makeDeleteHIT = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(deleteHITOperation()),
  );

/** The DeleteQualificationType deletes a Qualification type and deletes any HIT types that are associated with the Qualification type. Success means AWS accepted the request. */
export const makeDeleteQualificationType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(deleteQualificationTypeOperation()),
  );

/** The DeleteWorkerBlock operation allows you to reinstate a blocked Worker to work on your HITs. This operation reverses the effects of the CreateWorkerBlock operation. You need the Worker ID to use this operation. If the Worker ID is missing or invalid, this operation fails and returns the message “WorkerId is invalid.” If the specified Worker is not blocked, this operation returns successfully. Success means AWS accepted the request. */
export const makeDeleteWorkerBlock = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(deleteWorkerBlockOperation()),
  );

/** The DisassociateQualificationFromWorker revokes a previously granted Qualification from a user. Success means AWS accepted the request. */
export const makeDisassociateQualificationFromWorker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(
      disassociateQualificationFromWorkerOperation(),
    ),
  );

/** The GetAccountBalance operation retrieves the Prepaid HITs balance in your Amazon Mechanical Turk account if you are a Prepaid Requester. Alternatively, this operation will retrieve the remaining available AWS Billing usage if you have enabled AWS Billing. Note: If you have enabled AWS Billing and still have a remaining Prepaid HITs balance, this balance can be viewed on the My Account page in the Requester console. */
export const makeGetAccountBalance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(getAccountBalanceOperation()),
  );

/** The GetAssignment operation retrieves the details of the specified Assignment. */
export const makeGetAssignment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(getAssignmentOperation()),
  );

/** The GetFileUploadURL operation generates and returns a temporary URL. You use the temporary URL to retrieve a file uploaded by a Worker as an answer to a FileUploadAnswer question for a HIT. The temporary URL is generated the instant the GetFileUploadURL operation is called, and is valid for 60 seconds. You can get a temporary file upload URL any time until the HIT is disposed. After the HIT is disposed, any uploaded files are deleted, and cannot be retrieved. Pending Deprecation on December 12, 2017. The Answer Specification structure will no longer support the FileUploadAnswer element to be used for the QuestionForm data structure. Instead, we recommend that Requesters who want to create HITs asking Workers to upload files to use Amazon S3. */
export const makeGetFileUploadURL = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(getFileUploadURLOperation()),
  );

/** The GetHIT operation retrieves the details of the specified HIT. */
export const makeGetHIT = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(getHITOperation()),
  );

/** The GetQualificationScore operation returns the value of a Worker's Qualification for a given Qualification type. */
export const makeGetQualificationScore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(getQualificationScoreOperation()),
  );

/** The GetQualificationTypeoperation retrieves information about a Qualification type using its ID. */
export const makeGetQualificationType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(getQualificationTypeOperation()),
  );

/** The ListAssignmentsForHIT operation retrieves completed assignments for a HIT. You can use this operation to retrieve the results for a HIT. This call returns one page. Use listAssignmentsForHITPages to read subsequent pages. */
export const makeListAssignmentsForHIT = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(listAssignmentsForHITOperation()),
  );

/** The ListBonusPayments operation retrieves the amounts of bonuses you have paid to Workers for a given HIT or assignment. This call returns one page. Use listBonusPaymentsPages to read subsequent pages. */
export const makeListBonusPayments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(listBonusPaymentsOperation()),
  );

/** The ListHITs operation returns all of a Requester's HITs. The operation returns HITs of any status, except for HITs that have been deleted of with the DeleteHIT operation or that have been auto-deleted. This call returns one page. Use listHITsPages to read subsequent pages. */
export const makeListHITs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(listHITsOperation()),
  );

/** The ListHITsForQualificationType operation returns the HITs that use the given Qualification type for a Qualification requirement. The operation returns HITs of any status, except for HITs that have been deleted with the DeleteHIT operation or that have been auto-deleted. This call returns one page. Use listHITsForQualificationTypePages to read subsequent pages. */
export const makeListHITsForQualificationType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(listHITsForQualificationTypeOperation()),
  );

/** The ListQualificationRequests operation retrieves requests for Qualifications of a particular Qualification type. The owner of the Qualification type calls this operation to poll for pending requests, and accepts them using the AcceptQualification operation. This call returns one page. Use listQualificationRequestsPages to read subsequent pages. */
export const makeListQualificationRequests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(listQualificationRequestsOperation()),
  );

/** The ListQualificationTypes operation returns a list of Qualification types, filtered by an optional search term. This call returns one page. Use listQualificationTypesPages to read subsequent pages. */
export const makeListQualificationTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(listQualificationTypesOperation()),
  );

/** The ListReviewPolicyResultsForHIT operation retrieves the computed results and the actions taken in the course of executing your Review Policies for a given HIT. For information about how to specify Review Policies when you call CreateHIT, see Review Policies. The ListReviewPolicyResultsForHIT operation can return results for both Assignment-level and HIT-level review results. This call returns one page. Use listReviewPolicyResultsForHITPages to read subsequent pages. */
export const makeListReviewPolicyResultsForHIT = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(listReviewPolicyResultsForHITOperation()),
  );

/** The ListReviewableHITs operation retrieves the HITs with Status equal to Reviewable or Status equal to Reviewing that belong to the Requester calling the operation. This call returns one page. Use listReviewableHITsPages to read subsequent pages. */
export const makeListReviewableHITs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(listReviewableHITsOperation()),
  );

/** The ListWorkersBlocks operation retrieves a list of Workers who are blocked from working on your HITs. This call returns one page. Use listWorkerBlocksPages to read subsequent pages. */
export const makeListWorkerBlocks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(listWorkerBlocksOperation()),
  );

/** The ListWorkersWithQualificationType operation returns all of the Workers that have been associated with a given Qualification type. This call returns one page. Use listWorkersWithQualificationTypePages to read subsequent pages. */
export const makeListWorkersWithQualificationType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(
      listWorkersWithQualificationTypeOperation(),
    ),
  );

/** The NotifyWorkers operation sends an email to one or more Workers that you specify with the Worker ID. You can specify up to 100 Worker IDs to send the same message with a single call to the NotifyWorkers operation. The NotifyWorkers operation will send a notification email to a Worker only if you have previously approved or rejected work from the Worker. */
export const makeNotifyWorkers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(notifyWorkersOperation()),
  );

/** The RejectAssignment operation rejects the results of a completed assignment. Success means AWS accepted the request. */
export const makeRejectAssignment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(rejectAssignmentOperation()),
  );

/** The RejectQualificationRequest operation rejects a user's request for a Qualification. Success means AWS accepted the request. */
export const makeRejectQualificationRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(rejectQualificationRequestOperation()),
  );

/** The SendBonus operation issues a payment of money from your account to a Worker. This payment happens separately from the reward you pay to the Worker when you approve the Worker's assignment. The SendBonus operation requires the Worker's ID and the assignment ID as parameters to initiate payment of the bonus. You must include a message that explains the reason for the bonus payment, as the Worker may not be expecting the payment. Amazon Mechanical Turk collects a fee for bonus payments, similar to the HIT listing fee. This operation fails if your account does not have enough funds to pay for both the bonus and the fees. Success means AWS accepted the request. */
export const makeSendBonus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(sendBonusOperation()),
  );

/** The SendTestEventNotification operation causes Amazon Mechanical Turk to send a notification message as if a HIT event occurred, according to the provided notification specification. This allows you to test notifications without setting up notifications for a real HIT type and trying to trigger them using the website. When you call this operation, the service attempts to send the test notification immediately. Success means AWS accepted the request. */
export const makeSendTestEventNotification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(sendTestEventNotificationOperation()),
  );

/** The UpdateExpirationForHIT operation allows you update the expiration time of a HIT. If you update it to a time in the past, the HIT will be immediately expired. Success means AWS accepted the request. */
export const makeUpdateExpirationForHIT = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(updateExpirationForHITOperation()),
  );

/** The UpdateHITReviewStatus operation updates the status of a HIT. If the status is Reviewable, this operation can update the status to Reviewing, or it can revert a Reviewing HIT back to the Reviewable status. Success means AWS accepted the request. */
export const makeUpdateHITReviewStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(updateHITReviewStatusOperation()),
  );

/** The UpdateHITTypeOfHIT operation allows you to change the HITType properties of a HIT. This operation disassociates the HIT from its old HITType properties and associates it with the new HITType properties. The HIT takes on the properties of the new HITType in place of the old ones. Success means AWS accepted the request. */
export const makeUpdateHITTypeOfHIT = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(updateHITTypeOfHITOperation()),
  );

/** The UpdateNotificationSettings operation creates, updates, disables or re-enables notifications for a HIT type. If you call the UpdateNotificationSettings operation for a HIT type that already has a notification specification, the operation replaces the old specification with a new one. You can call the UpdateNotificationSettings operation to enable or disable notifications for the HIT type, without having to modify the notification specification itself by providing updates to the Active status without specifying a new notification specification. To change the Active status of a HIT type's notifications, the HIT type must already have a notification specification, or one must be provided in the same call to UpdateNotificationSettings. Success means AWS accepted the request. */
export const makeUpdateNotificationSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(updateNotificationSettingsOperation()),
  );

/** The UpdateQualificationType operation modifies the attributes of an existing Qualification type, which is represented by a QualificationType data structure. Only the owner of a Qualification type can modify its attributes. */
export const makeUpdateQualificationType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mTurkService)(updateQualificationTypeOperation()),
  );

/** The makeMTurkClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMTurkClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(mTurkService);
    const bindOperationPages = aws.bindOperationPages(mTurkService);
    const listAssignmentsForHITOperationDefinition =
      listAssignmentsForHITOperation();
    const listBonusPaymentsOperationDefinition = listBonusPaymentsOperation();
    const listHITsOperationDefinition = listHITsOperation();
    const listHITsForQualificationTypeOperationDefinition =
      listHITsForQualificationTypeOperation();
    const listQualificationRequestsOperationDefinition =
      listQualificationRequestsOperation();
    const listQualificationTypesOperationDefinition =
      listQualificationTypesOperation();
    const listReviewPolicyResultsForHITOperationDefinition =
      listReviewPolicyResultsForHITOperation();
    const listReviewableHITsOperationDefinition = listReviewableHITsOperation();
    const listWorkerBlocksOperationDefinition = listWorkerBlocksOperation();
    const listWorkersWithQualificationTypeOperationDefinition =
      listWorkersWithQualificationTypeOperation();
    return {
      /** The AcceptQualificationRequest operation approves a Worker's request for a Qualification. Success means AWS accepted the request. */
      acceptQualificationRequest: bindOperation(
        acceptQualificationRequestOperation(),
      ),
      /** The ApproveAssignment operation approves the results of a completed assignment. Success means AWS accepted the request. */
      approveAssignment: bindOperation(approveAssignmentOperation()),
      /** The AssociateQualificationWithWorker operation gives a Worker a Qualification. AssociateQualificationWithWorker does not require that the Worker submit a Qualification request. It gives the Qualification directly to the Worker. Success means AWS accepted the request. */
      associateQualificationWithWorker: bindOperation(
        associateQualificationWithWorkerOperation(),
      ),
      /** The CreateAdditionalAssignmentsForHIT operation increases the maximum number of assignments of an existing HIT. Success means AWS accepted the request. */
      createAdditionalAssignmentsForHIT: bindOperation(
        createAdditionalAssignmentsForHITOperation(),
      ),
      /** The CreateHIT operation creates a new Human Intelligence Task (HIT). The new HIT is made available for Workers to find and accept on the Amazon Mechanical Turk website. */
      createHIT: bindOperation(createHITOperation()),
      /** The CreateHITType operation creates a new HIT type. This operation allows you to define a standard set of HIT properties to use when creating HITs. If you register a HIT type with values that match an existing HIT type, the HIT type ID of the existing type will be returned. */
      createHITType: bindOperation(createHITTypeOperation()),
      /** The CreateHITWithHITType operation creates a new Human Intelligence Task (HIT) using an existing HITTypeID generated by the CreateHITType operation. */
      createHITWithHITType: bindOperation(createHITWithHITTypeOperation()),
      /** The CreateQualificationType operation creates a new Qualification type, which is represented by a QualificationType data structure. */
      createQualificationType: bindOperation(
        createQualificationTypeOperation(),
      ),
      /** The CreateWorkerBlock operation allows you to prevent a Worker from working on your HITs. For example, you can block a Worker who is producing poor quality work. You can block up to 100,000 Workers. Success means AWS accepted the request. */
      createWorkerBlock: bindOperation(createWorkerBlockOperation()),
      /** The DeleteHIT operation is used to delete HIT that is no longer needed. Only the Requester who created the HIT can delete it. Success means AWS accepted the request. */
      deleteHIT: bindOperation(deleteHITOperation()),
      /** The DeleteQualificationType deletes a Qualification type and deletes any HIT types that are associated with the Qualification type. Success means AWS accepted the request. */
      deleteQualificationType: bindOperation(
        deleteQualificationTypeOperation(),
      ),
      /** The DeleteWorkerBlock operation allows you to reinstate a blocked Worker to work on your HITs. This operation reverses the effects of the CreateWorkerBlock operation. You need the Worker ID to use this operation. If the Worker ID is missing or invalid, this operation fails and returns the message “WorkerId is invalid.” If the specified Worker is not blocked, this operation returns successfully. Success means AWS accepted the request. */
      deleteWorkerBlock: bindOperation(deleteWorkerBlockOperation()),
      /** The DisassociateQualificationFromWorker revokes a previously granted Qualification from a user. Success means AWS accepted the request. */
      disassociateQualificationFromWorker: bindOperation(
        disassociateQualificationFromWorkerOperation(),
      ),
      /** The GetAccountBalance operation retrieves the Prepaid HITs balance in your Amazon Mechanical Turk account if you are a Prepaid Requester. Alternatively, this operation will retrieve the remaining available AWS Billing usage if you have enabled AWS Billing. Note: If you have enabled AWS Billing and still have a remaining Prepaid HITs balance, this balance can be viewed on the My Account page in the Requester console. */
      getAccountBalance: bindOperation(getAccountBalanceOperation()),
      /** The GetAssignment operation retrieves the details of the specified Assignment. */
      getAssignment: bindOperation(getAssignmentOperation()),
      /** The GetFileUploadURL operation generates and returns a temporary URL. You use the temporary URL to retrieve a file uploaded by a Worker as an answer to a FileUploadAnswer question for a HIT. The temporary URL is generated the instant the GetFileUploadURL operation is called, and is valid for 60 seconds. You can get a temporary file upload URL any time until the HIT is disposed. After the HIT is disposed, any uploaded files are deleted, and cannot be retrieved. Pending Deprecation on December 12, 2017. The Answer Specification structure will no longer support the FileUploadAnswer element to be used for the QuestionForm data structure. Instead, we recommend that Requesters who want to create HITs asking Workers to upload files to use Amazon S3. */
      getFileUploadURL: bindOperation(getFileUploadURLOperation()),
      /** The GetHIT operation retrieves the details of the specified HIT. */
      getHIT: bindOperation(getHITOperation()),
      /** The GetQualificationScore operation returns the value of a Worker's Qualification for a given Qualification type. */
      getQualificationScore: bindOperation(getQualificationScoreOperation()),
      /** The GetQualificationTypeoperation retrieves information about a Qualification type using its ID. */
      getQualificationType: bindOperation(getQualificationTypeOperation()),
      /** The ListAssignmentsForHIT operation retrieves completed assignments for a HIT. You can use this operation to retrieve the results for a HIT. This call returns one page. Use listAssignmentsForHITPages to read subsequent pages. */
      listAssignmentsForHIT: bindOperation(
        listAssignmentsForHITOperationDefinition,
      ),
      /** The ListBonusPayments operation retrieves the amounts of bonuses you have paid to Workers for a given HIT or assignment. This call returns one page. Use listBonusPaymentsPages to read subsequent pages. */
      listBonusPayments: bindOperation(listBonusPaymentsOperationDefinition),
      /** The ListHITs operation returns all of a Requester's HITs. The operation returns HITs of any status, except for HITs that have been deleted of with the DeleteHIT operation or that have been auto-deleted. This call returns one page. Use listHITsPages to read subsequent pages. */
      listHITs: bindOperation(listHITsOperationDefinition),
      /** The ListHITsForQualificationType operation returns the HITs that use the given Qualification type for a Qualification requirement. The operation returns HITs of any status, except for HITs that have been deleted with the DeleteHIT operation or that have been auto-deleted. This call returns one page. Use listHITsForQualificationTypePages to read subsequent pages. */
      listHITsForQualificationType: bindOperation(
        listHITsForQualificationTypeOperationDefinition,
      ),
      /** The ListQualificationRequests operation retrieves requests for Qualifications of a particular Qualification type. The owner of the Qualification type calls this operation to poll for pending requests, and accepts them using the AcceptQualification operation. This call returns one page. Use listQualificationRequestsPages to read subsequent pages. */
      listQualificationRequests: bindOperation(
        listQualificationRequestsOperationDefinition,
      ),
      /** The ListQualificationTypes operation returns a list of Qualification types, filtered by an optional search term. This call returns one page. Use listQualificationTypesPages to read subsequent pages. */
      listQualificationTypes: bindOperation(
        listQualificationTypesOperationDefinition,
      ),
      /** The ListReviewPolicyResultsForHIT operation retrieves the computed results and the actions taken in the course of executing your Review Policies for a given HIT. For information about how to specify Review Policies when you call CreateHIT, see Review Policies. The ListReviewPolicyResultsForHIT operation can return results for both Assignment-level and HIT-level review results. This call returns one page. Use listReviewPolicyResultsForHITPages to read subsequent pages. */
      listReviewPolicyResultsForHIT: bindOperation(
        listReviewPolicyResultsForHITOperationDefinition,
      ),
      /** The ListReviewableHITs operation retrieves the HITs with Status equal to Reviewable or Status equal to Reviewing that belong to the Requester calling the operation. This call returns one page. Use listReviewableHITsPages to read subsequent pages. */
      listReviewableHITs: bindOperation(listReviewableHITsOperationDefinition),
      /** The ListWorkersBlocks operation retrieves a list of Workers who are blocked from working on your HITs. This call returns one page. Use listWorkerBlocksPages to read subsequent pages. */
      listWorkerBlocks: bindOperation(listWorkerBlocksOperationDefinition),
      /** The ListWorkersWithQualificationType operation returns all of the Workers that have been associated with a given Qualification type. This call returns one page. Use listWorkersWithQualificationTypePages to read subsequent pages. */
      listWorkersWithQualificationType: bindOperation(
        listWorkersWithQualificationTypeOperationDefinition,
      ),
      /** The NotifyWorkers operation sends an email to one or more Workers that you specify with the Worker ID. You can specify up to 100 Worker IDs to send the same message with a single call to the NotifyWorkers operation. The NotifyWorkers operation will send a notification email to a Worker only if you have previously approved or rejected work from the Worker. */
      notifyWorkers: bindOperation(notifyWorkersOperation()),
      /** The RejectAssignment operation rejects the results of a completed assignment. Success means AWS accepted the request. */
      rejectAssignment: bindOperation(rejectAssignmentOperation()),
      /** The RejectQualificationRequest operation rejects a user's request for a Qualification. Success means AWS accepted the request. */
      rejectQualificationRequest: bindOperation(
        rejectQualificationRequestOperation(),
      ),
      /** The SendBonus operation issues a payment of money from your account to a Worker. This payment happens separately from the reward you pay to the Worker when you approve the Worker's assignment. The SendBonus operation requires the Worker's ID and the assignment ID as parameters to initiate payment of the bonus. You must include a message that explains the reason for the bonus payment, as the Worker may not be expecting the payment. Amazon Mechanical Turk collects a fee for bonus payments, similar to the HIT listing fee. This operation fails if your account does not have enough funds to pay for both the bonus and the fees. Success means AWS accepted the request. */
      sendBonus: bindOperation(sendBonusOperation()),
      /** The SendTestEventNotification operation causes Amazon Mechanical Turk to send a notification message as if a HIT event occurred, according to the provided notification specification. This allows you to test notifications without setting up notifications for a real HIT type and trying to trigger them using the website. When you call this operation, the service attempts to send the test notification immediately. Success means AWS accepted the request. */
      sendTestEventNotification: bindOperation(
        sendTestEventNotificationOperation(),
      ),
      /** The UpdateExpirationForHIT operation allows you update the expiration time of a HIT. If you update it to a time in the past, the HIT will be immediately expired. Success means AWS accepted the request. */
      updateExpirationForHIT: bindOperation(updateExpirationForHITOperation()),
      /** The UpdateHITReviewStatus operation updates the status of a HIT. If the status is Reviewable, this operation can update the status to Reviewing, or it can revert a Reviewing HIT back to the Reviewable status. Success means AWS accepted the request. */
      updateHITReviewStatus: bindOperation(updateHITReviewStatusOperation()),
      /** The UpdateHITTypeOfHIT operation allows you to change the HITType properties of a HIT. This operation disassociates the HIT from its old HITType properties and associates it with the new HITType properties. The HIT takes on the properties of the new HITType in place of the old ones. Success means AWS accepted the request. */
      updateHITTypeOfHIT: bindOperation(updateHITTypeOfHITOperation()),
      /** The UpdateNotificationSettings operation creates, updates, disables or re-enables notifications for a HIT type. If you call the UpdateNotificationSettings operation for a HIT type that already has a notification specification, the operation replaces the old specification with a new one. You can call the UpdateNotificationSettings operation to enable or disable notifications for the HIT type, without having to modify the notification specification itself by providing updates to the Active status without specifying a new notification specification. To change the Active status of a HIT type's notifications, the HIT type must already have a notification specification, or one must be provided in the same call to UpdateNotificationSettings. Success means AWS accepted the request. */
      updateNotificationSettings: bindOperation(
        updateNotificationSettingsOperation(),
      ),
      /** The UpdateQualificationType operation modifies the attributes of an existing Qualification type, which is represented by a QualificationType data structure. Only the owner of a Qualification type can modify its attributes. */
      updateQualificationType: bindOperation(
        updateQualificationTypeOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssignmentsForHITPages: bindOperationPages(
        listAssignmentsForHITOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBonusPaymentsPages: bindOperationPages(
        listBonusPaymentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHITsPages: bindOperationPages(listHITsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHITsForQualificationTypePages: bindOperationPages(
        listHITsForQualificationTypeOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQualificationRequestsPages: bindOperationPages(
        listQualificationRequestsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQualificationTypesPages: bindOperationPages(
        listQualificationTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReviewPolicyResultsForHITPages: bindOperationPages(
        listReviewPolicyResultsForHITOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReviewableHITsPages: bindOperationPages(
        listReviewableHITsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkerBlocksPages: bindOperationPages(
        listWorkerBlocksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkersWithQualificationTypePages: bindOperationPages(
        listWorkersWithQualificationTypeOperationDefinition,
      ),
    };
  },
);
