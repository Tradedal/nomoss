import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const sqsService: AwsServiceDefinition = {
  service: "com.amazonaws.sqs#AmazonSQS",
  version: "2012-11-05",
  protocol: "awsJson1_0",
  signingName: "sqs",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sqs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sqs.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sqs.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sqs.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sqs.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sqs.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://sqs-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://sqs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sqs-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sqs-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sqs-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sqs-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sqs-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sqs.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sqs.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sqs.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sqs.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sqs.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sqs.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sqs-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sqs-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sqs-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sqs-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sqs-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sqs-fips.{region}.api.amazonwebservices.eu",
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
  awsQueryCompatible: true,
};

const sqsErrorQueueDoesNotExist = {
  name: "QueueDoesNotExist",
  code: "AWS.SimpleQueueService.NonExistentQueue",
  retryable: null,
  schema: Schemas.QueueDoesNotExist,
};

const sqsErrorUnsupportedOperation = {
  name: "UnsupportedOperation",
  code: "AWS.SimpleQueueService.UnsupportedOperation",
  retryable: null,
  schema: Schemas.UnsupportedOperation,
};

const sqsErrorInvalidSecurity = {
  name: "InvalidSecurity",
  code: "InvalidSecurity",
  retryable: null,
  schema: Schemas.InvalidSecurity,
};

const sqsErrorOverLimit = {
  name: "OverLimit",
  code: "OverLimit",
  retryable: null,
  schema: Schemas.OverLimit,
};

const sqsErrorRequestThrottled = {
  name: "RequestThrottled",
  code: "RequestThrottled",
  retryable: null,
  schema: Schemas.RequestThrottled,
};

const sqsErrorInvalidAddress = {
  name: "InvalidAddress",
  code: "InvalidAddress",
  retryable: null,
  schema: Schemas.InvalidAddress,
};

const sqsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const sqsErrorMessageNotInflight = {
  name: "MessageNotInflight",
  code: "AWS.SimpleQueueService.MessageNotInflight",
  retryable: null,
  schema: Schemas.MessageNotInflight,
};

const sqsErrorReceiptHandleIsInvalid = {
  name: "ReceiptHandleIsInvalid",
  code: "ReceiptHandleIsInvalid",
  retryable: null,
  schema: Schemas.ReceiptHandleIsInvalid,
};

const sqsErrorBatchEntryIdsNotDistinct = {
  name: "BatchEntryIdsNotDistinct",
  code: "AWS.SimpleQueueService.BatchEntryIdsNotDistinct",
  retryable: null,
  schema: Schemas.BatchEntryIdsNotDistinct,
};

const sqsErrorEmptyBatchRequest = {
  name: "EmptyBatchRequest",
  code: "AWS.SimpleQueueService.EmptyBatchRequest",
  retryable: null,
  schema: Schemas.EmptyBatchRequest,
};

const sqsErrorInvalidBatchEntryId = {
  name: "InvalidBatchEntryId",
  code: "AWS.SimpleQueueService.InvalidBatchEntryId",
  retryable: null,
  schema: Schemas.InvalidBatchEntryId,
};

const sqsErrorTooManyEntriesInBatchRequest = {
  name: "TooManyEntriesInBatchRequest",
  code: "AWS.SimpleQueueService.TooManyEntriesInBatchRequest",
  retryable: null,
  schema: Schemas.TooManyEntriesInBatchRequest,
};

const sqsErrorInvalidAttributeName = {
  name: "InvalidAttributeName",
  retryable: null,
  schema: Schemas.InvalidAttributeName,
};

const sqsErrorInvalidAttributeValue = {
  name: "InvalidAttributeValue",
  retryable: null,
  schema: Schemas.InvalidAttributeValue,
};

const sqsErrorQueueDeletedRecently = {
  name: "QueueDeletedRecently",
  code: "AWS.SimpleQueueService.QueueDeletedRecently",
  retryable: null,
  schema: Schemas.QueueDeletedRecently,
};

const sqsErrorQueueNameExists = {
  name: "QueueNameExists",
  code: "QueueAlreadyExists",
  retryable: null,
  schema: Schemas.QueueNameExists,
};

const sqsErrorInvalidIdFormat = {
  name: "InvalidIdFormat",
  retryable: null,
  schema: Schemas.InvalidIdFormat,
};

const sqsErrorPurgeQueueInProgress = {
  name: "PurgeQueueInProgress",
  code: "AWS.SimpleQueueService.PurgeQueueInProgress",
  retryable: null,
  schema: Schemas.PurgeQueueInProgress,
};

const sqsErrorKmsAccessDenied = {
  name: "KmsAccessDenied",
  code: "KMS.AccessDeniedException",
  retryable: null,
  schema: Schemas.KmsAccessDenied,
};

const sqsErrorKmsDisabled = {
  name: "KmsDisabled",
  code: "KMS.DisabledException",
  retryable: null,
  schema: Schemas.KmsDisabled,
};

const sqsErrorKmsInvalidKeyUsage = {
  name: "KmsInvalidKeyUsage",
  code: "KMS.InvalidKeyUsageException",
  retryable: null,
  schema: Schemas.KmsInvalidKeyUsage,
};

const sqsErrorKmsInvalidState = {
  name: "KmsInvalidState",
  code: "KMS.InvalidStateException",
  retryable: null,
  schema: Schemas.KmsInvalidState,
};

const sqsErrorKmsNotFound = {
  name: "KmsNotFound",
  code: "KMS.NotFoundException",
  retryable: null,
  schema: Schemas.KmsNotFound,
};

const sqsErrorKmsThrottled = {
  name: "KmsThrottled",
  code: "KMS.ThrottlingException",
  retryable: null,
  schema: Schemas.KmsThrottled,
};

const sqsErrorKmsOptInRequired = {
  name: "KmsOptInRequired",
  code: "KMS.OptInRequired",
  retryable: null,
  schema: Schemas.KmsOptInRequired,
};

const sqsErrorInvalidMessageContents = {
  name: "InvalidMessageContents",
  retryable: null,
  schema: Schemas.InvalidMessageContents,
};

const sqsErrorBatchRequestTooLong = {
  name: "BatchRequestTooLong",
  code: "AWS.SimpleQueueService.BatchRequestTooLong",
  retryable: null,
  schema: Schemas.BatchRequestTooLong,
};

const addPermissionOperation = () =>
  ({
    name: "AddPermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.AddPermission",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.AddPermissionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.AddPermissionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorOverLimit,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const cancelMessageMoveTaskOperation = () =>
  ({
    name: "CancelMessageMoveTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.CancelMessageMoveTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.CancelMessageMoveTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.CancelMessageMoveTaskRequest,
    output: Schemas.CancelMessageMoveTaskResult,
    errors: [
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
      sqsErrorResourceNotFoundException,
    ],
  }) as const;

const changeMessageVisibilityOperation = () =>
  ({
    name: "ChangeMessageVisibility",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.ChangeMessageVisibility",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ChangeMessageVisibilityRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ChangeMessageVisibilityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      sqsErrorMessageNotInflight,
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
      sqsErrorReceiptHandleIsInvalid,
    ],
  }) as const;

const changeMessageVisibilityBatchOperation = () =>
  ({
    name: "ChangeMessageVisibilityBatch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.ChangeMessageVisibilityBatch",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ChangeMessageVisibilityBatchRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ChangeMessageVisibilityBatchRequest,
    output: Schemas.ChangeMessageVisibilityBatchResult,
    errors: [
      sqsErrorBatchEntryIdsNotDistinct,
      sqsErrorEmptyBatchRequest,
      sqsErrorInvalidBatchEntryId,
      sqsErrorQueueDoesNotExist,
      sqsErrorTooManyEntriesInBatchRequest,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const createQueueOperation = () =>
  ({
    name: "CreateQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.CreateQueue",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.CreateQueueRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.CreateQueueRequest,
    output: Schemas.CreateQueueResult,
    errors: [
      sqsErrorInvalidAttributeName,
      sqsErrorInvalidAttributeValue,
      sqsErrorQueueDeletedRecently,
      sqsErrorQueueNameExists,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const deleteMessageOperation = () =>
  ({
    name: "DeleteMessage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.DeleteMessage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DeleteMessageRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteMessageRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      sqsErrorInvalidIdFormat,
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
      sqsErrorReceiptHandleIsInvalid,
    ],
  }) as const;

const deleteMessageBatchOperation = () =>
  ({
    name: "DeleteMessageBatch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.DeleteMessageBatch",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DeleteMessageBatchRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteMessageBatchRequest,
    output: Schemas.DeleteMessageBatchResult,
    errors: [
      sqsErrorBatchEntryIdsNotDistinct,
      sqsErrorEmptyBatchRequest,
      sqsErrorInvalidBatchEntryId,
      sqsErrorQueueDoesNotExist,
      sqsErrorTooManyEntriesInBatchRequest,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const deleteQueueOperation = () =>
  ({
    name: "DeleteQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.DeleteQueue",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DeleteQueueRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteQueueRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const getQueueAttributesOperation = () =>
  ({
    name: "GetQueueAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.GetQueueAttributes",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.GetQueueAttributesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.GetQueueAttributesRequest,
    output: Schemas.GetQueueAttributesResult,
    errors: [
      sqsErrorInvalidAttributeName,
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const getQueueUrlOperation = () =>
  ({
    name: "GetQueueUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.GetQueueUrl",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.GetQueueUrlRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.GetQueueUrlRequest,
    output: Schemas.GetQueueUrlResult,
    errors: [
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const listDeadLetterSourceQueuesOperation = () =>
  ({
    name: "ListDeadLetterSourceQueues",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.ListDeadLetterSourceQueues",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListDeadLetterSourceQueuesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListDeadLetterSourceQueuesRequest,
    output: Schemas.ListDeadLetterSourceQueuesResult,
    errors: [
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const listMessageMoveTasksOperation = () =>
  ({
    name: "ListMessageMoveTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.ListMessageMoveTasks",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ListMessageMoveTasksRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListMessageMoveTasksRequest,
    output: Schemas.ListMessageMoveTasksResult,
    errors: [
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
      sqsErrorResourceNotFoundException,
    ],
  }) as const;

const listQueueTagsOperation = () =>
  ({
    name: "ListQueueTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.ListQueueTags",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ListQueueTagsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListQueueTagsRequest,
    output: Schemas.ListQueueTagsResult,
    errors: [
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const listQueuesOperation = () =>
  ({
    name: "ListQueues",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.ListQueues",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListQueuesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListQueuesRequest,
    output: Schemas.ListQueuesResult,
    errors: [
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const purgeQueueOperation = () =>
  ({
    name: "PurgeQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.PurgeQueue",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.PurgeQueueRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.PurgeQueueRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorPurgeQueueInProgress,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const receiveMessageOperation = () =>
  ({
    name: "ReceiveMessage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.ReceiveMessage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ReceiveMessageRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ReceiveMessageRequest,
    output: Schemas.ReceiveMessageResult,
    errors: [
      sqsErrorKmsAccessDenied,
      sqsErrorKmsDisabled,
      sqsErrorKmsInvalidKeyUsage,
      sqsErrorKmsInvalidState,
      sqsErrorKmsNotFound,
      sqsErrorKmsThrottled,
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorKmsOptInRequired,
      sqsErrorOverLimit,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const removePermissionOperation = () =>
  ({
    name: "RemovePermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.RemovePermission",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.RemovePermissionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.RemovePermissionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const sendMessageOperation = () =>
  ({
    name: "SendMessage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.SendMessage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.SendMessageRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.SendMessageRequest,
    output: Schemas.SendMessageResult,
    errors: [
      sqsErrorInvalidMessageContents,
      sqsErrorKmsAccessDenied,
      sqsErrorKmsDisabled,
      sqsErrorKmsInvalidKeyUsage,
      sqsErrorKmsInvalidState,
      sqsErrorKmsNotFound,
      sqsErrorKmsThrottled,
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorKmsOptInRequired,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const sendMessageBatchOperation = () =>
  ({
    name: "SendMessageBatch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.SendMessageBatch",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.SendMessageBatchRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.SendMessageBatchRequest,
    output: Schemas.SendMessageBatchResult,
    errors: [
      sqsErrorBatchEntryIdsNotDistinct,
      sqsErrorBatchRequestTooLong,
      sqsErrorEmptyBatchRequest,
      sqsErrorInvalidBatchEntryId,
      sqsErrorKmsAccessDenied,
      sqsErrorKmsDisabled,
      sqsErrorKmsInvalidKeyUsage,
      sqsErrorKmsInvalidState,
      sqsErrorKmsNotFound,
      sqsErrorKmsThrottled,
      sqsErrorQueueDoesNotExist,
      sqsErrorTooManyEntriesInBatchRequest,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorKmsOptInRequired,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const setQueueAttributesOperation = () =>
  ({
    name: "SetQueueAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.SetQueueAttributes",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.SetQueueAttributesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.SetQueueAttributesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      sqsErrorInvalidAttributeName,
      sqsErrorInvalidAttributeValue,
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorOverLimit,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const startMessageMoveTaskOperation = () =>
  ({
    name: "StartMessageMoveTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.StartMessageMoveTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.StartMessageMoveTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.StartMessageMoveTaskRequest,
    output: Schemas.StartMessageMoveTaskResult,
    errors: [
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
      sqsErrorResourceNotFoundException,
    ],
  }) as const;

const tagQueueOperation = () =>
  ({
    name: "TagQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.TagQueue",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.TagQueueRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.TagQueueRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

const untagQueueOperation = () =>
  ({
    name: "UntagQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSQS.UntagQueue",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UntagQueueRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UntagQueueRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      sqsErrorQueueDoesNotExist,
      sqsErrorUnsupportedOperation,
      sqsErrorInvalidSecurity,
      sqsErrorRequestThrottled,
      sqsErrorInvalidAddress,
    ],
  }) as const;

/** Adds a permission to a queue for a specific principal. This allows sharing access to the queue. Success means AWS accepted the request. */
export const makeAddPermission = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(addPermissionOperation()),
  );

/** Cancels a specified message movement task. A message movement can only be cancelled when the current status is RUNNING. Cancelling a message movement task does not revert the messages that have already been moved. It can only stop the messages that have not been moved yet. */
export const makeCancelMessageMoveTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(cancelMessageMoveTaskOperation()),
  );

/** Changes the visibility timeout of a specified message in a queue to a new value. The default visibility timeout for a message is 30 seconds. The minimum is 0 seconds. The maximum is 12 hours. For more information, see Visibility Timeout in the Amazon SQS Developer Guide. Success means AWS accepted the request. */
export const makeChangeMessageVisibility = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(changeMessageVisibilityOperation()),
  );

/** Changes the visibility timeout of multiple messages. This is a batch version of ChangeMessageVisibility. The result of the action on each message is reported individually in the response. You can send up to 10 ChangeMessageVisibility requests with each ChangeMessageVisibilityBatch action. */
export const makeChangeMessageVisibilityBatch = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(changeMessageVisibilityBatchOperation()),
  );

/** Creates a new standard or FIFO queue. You can pass one or more attributes in the request. Keep the following in mind: */
export const makeCreateQueue = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(createQueueOperation()),
  );

/** Deletes the specified message from the specified queue. To select the message to delete, use the ReceiptHandle of the message (not the MessageId which you receive when you send the message). Amazon SQS can delete a message from a queue even if a visibility timeout setting causes the message to be locked by another consumer. Amazon SQS automatically deletes messages left in a queue longer than the retention period configured for the queue. Success means AWS accepted the request. */
export const makeDeleteMessage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(deleteMessageOperation()),
  );

/** Deletes up to ten messages from the specified queue. This is a batch version of DeleteMessage. The result of the action on each message is reported individually in the response. */
export const makeDeleteMessageBatch = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(deleteMessageBatchOperation()),
  );

/** Deletes the queue specified by the QueueUrl, regardless of the queue's contents. Success means AWS accepted the request. */
export const makeDeleteQueue = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(deleteQueueOperation()),
  );

/** Gets attributes for the specified queue. */
export const makeGetQueueAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(getQueueAttributesOperation()),
  );

/** The GetQueueUrl API returns the URL of an existing Amazon SQS queue. This is useful when you know the queue's name but need to retrieve its URL for further operations. */
export const makeGetQueueUrl = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(getQueueUrlOperation()),
  );

/** Returns a list of your queues that have the RedrivePolicy queue attribute configured with a dead-letter queue. This call returns one page. Use listDeadLetterSourceQueuesPages to read subsequent pages. */
export const makeListDeadLetterSourceQueues = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(listDeadLetterSourceQueuesOperation()),
  );

/** Gets the most recent message movement tasks (up to 10) under a specific source queue. */
export const makeListMessageMoveTasks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(listMessageMoveTasksOperation()),
  );

/** List all cost allocation tags added to the specified Amazon SQS queue. For an overview, see Tagging Your Amazon SQS Queues in the Amazon SQS Developer Guide. */
export const makeListQueueTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(listQueueTagsOperation()),
  );

/** Returns a list of your queues in the current region. The response includes a maximum of 1,000 results. If you specify a value for the optional QueueNamePrefix parameter, only queues with a name that begins with the specified value are returned. This call returns one page. Use listQueuesPages to read subsequent pages. */
export const makeListQueues = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(listQueuesOperation()),
  );

/** Deletes available messages in a queue (including in-flight messages) specified by the QueueURL parameter. Success means AWS accepted the request. */
export const makePurgeQueue = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(purgeQueueOperation()),
  );

/** Retrieves one or more messages (up to 10), from the specified queue. Using the WaitTimeSeconds parameter enables long-poll support. For more information, see Amazon SQS Long Polling in the Amazon SQS Developer Guide. */
export const makeReceiveMessage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(receiveMessageOperation()),
  );

/** Revokes any permissions in the queue policy that matches the specified Label parameter. Success means AWS accepted the request. */
export const makeRemovePermission = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(removePermissionOperation()),
  );

/** Delivers a message to the specified queue. */
export const makeSendMessage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(sendMessageOperation()),
  );

/** You can use SendMessageBatch to send up to 10 messages to the specified queue by assigning either identical or different values to each message (or by not assigning values at all). This is a batch version of SendMessage. For a FIFO queue, multiple messages within a single batch are enqueued in the order they are sent. */
export const makeSendMessageBatch = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(sendMessageBatchOperation()),
  );

/** Sets the value of one or more queue attributes, like a policy. When you change a queue's attributes, the change can take up to 60 seconds for most of the attributes to propagate throughout the Amazon SQS system. Changes made to the MessageRetentionPeriod attribute can take up to 15 minutes and will impact existing messages in the queue potentially causing them to be expired and deleted if the MessageRetentionPeriod is reduced below the age of existing messages. Success means AWS accepted the request. */
export const makeSetQueueAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(setQueueAttributesOperation()),
  );

/** Starts an asynchronous task to move messages from a specified source queue to a specified destination queue. */
export const makeStartMessageMoveTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(startMessageMoveTaskOperation()),
  );

/** Add cost allocation tags to the specified Amazon SQS queue. For an overview, see Tagging Your Amazon SQS Queues in the Amazon SQS Developer Guide. Success means AWS accepted the request. */
export const makeTagQueue = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(tagQueueOperation()),
  );

/** Remove cost allocation tags from the specified Amazon SQS queue. For an overview, see Tagging Your Amazon SQS Queues in the Amazon SQS Developer Guide. Success means AWS accepted the request. */
export const makeUntagQueue = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(sqsService)(untagQueueOperation()),
  );

/** The makeSQSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSQSClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(sqsService);
  const bindOperationPages = aws.bindOperationPages(sqsService);
  const listDeadLetterSourceQueuesOperationDefinition =
    listDeadLetterSourceQueuesOperation();
  const listQueuesOperationDefinition = listQueuesOperation();
  return {
    /** Adds a permission to a queue for a specific principal. This allows sharing access to the queue. Success means AWS accepted the request. */
    addPermission: bindOperation(addPermissionOperation()),
    /** Cancels a specified message movement task. A message movement can only be cancelled when the current status is RUNNING. Cancelling a message movement task does not revert the messages that have already been moved. It can only stop the messages that have not been moved yet. */
    cancelMessageMoveTask: bindOperation(cancelMessageMoveTaskOperation()),
    /** Changes the visibility timeout of a specified message in a queue to a new value. The default visibility timeout for a message is 30 seconds. The minimum is 0 seconds. The maximum is 12 hours. For more information, see Visibility Timeout in the Amazon SQS Developer Guide. Success means AWS accepted the request. */
    changeMessageVisibility: bindOperation(changeMessageVisibilityOperation()),
    /** Changes the visibility timeout of multiple messages. This is a batch version of ChangeMessageVisibility. The result of the action on each message is reported individually in the response. You can send up to 10 ChangeMessageVisibility requests with each ChangeMessageVisibilityBatch action. */
    changeMessageVisibilityBatch: bindOperation(
      changeMessageVisibilityBatchOperation(),
    ),
    /** Creates a new standard or FIFO queue. You can pass one or more attributes in the request. Keep the following in mind: */
    createQueue: bindOperation(createQueueOperation()),
    /** Deletes the specified message from the specified queue. To select the message to delete, use the ReceiptHandle of the message (not the MessageId which you receive when you send the message). Amazon SQS can delete a message from a queue even if a visibility timeout setting causes the message to be locked by another consumer. Amazon SQS automatically deletes messages left in a queue longer than the retention period configured for the queue. Success means AWS accepted the request. */
    deleteMessage: bindOperation(deleteMessageOperation()),
    /** Deletes up to ten messages from the specified queue. This is a batch version of DeleteMessage. The result of the action on each message is reported individually in the response. */
    deleteMessageBatch: bindOperation(deleteMessageBatchOperation()),
    /** Deletes the queue specified by the QueueUrl, regardless of the queue's contents. Success means AWS accepted the request. */
    deleteQueue: bindOperation(deleteQueueOperation()),
    /** Gets attributes for the specified queue. */
    getQueueAttributes: bindOperation(getQueueAttributesOperation()),
    /** The GetQueueUrl API returns the URL of an existing Amazon SQS queue. This is useful when you know the queue's name but need to retrieve its URL for further operations. */
    getQueueUrl: bindOperation(getQueueUrlOperation()),
    /** Returns a list of your queues that have the RedrivePolicy queue attribute configured with a dead-letter queue. This call returns one page. Use listDeadLetterSourceQueuesPages to read subsequent pages. */
    listDeadLetterSourceQueues: bindOperation(
      listDeadLetterSourceQueuesOperationDefinition,
    ),
    /** Gets the most recent message movement tasks (up to 10) under a specific source queue. */
    listMessageMoveTasks: bindOperation(listMessageMoveTasksOperation()),
    /** List all cost allocation tags added to the specified Amazon SQS queue. For an overview, see Tagging Your Amazon SQS Queues in the Amazon SQS Developer Guide. */
    listQueueTags: bindOperation(listQueueTagsOperation()),
    /** Returns a list of your queues in the current region. The response includes a maximum of 1,000 results. If you specify a value for the optional QueueNamePrefix parameter, only queues with a name that begins with the specified value are returned. This call returns one page. Use listQueuesPages to read subsequent pages. */
    listQueues: bindOperation(listQueuesOperationDefinition),
    /** Deletes available messages in a queue (including in-flight messages) specified by the QueueURL parameter. Success means AWS accepted the request. */
    purgeQueue: bindOperation(purgeQueueOperation()),
    /** Retrieves one or more messages (up to 10), from the specified queue. Using the WaitTimeSeconds parameter enables long-poll support. For more information, see Amazon SQS Long Polling in the Amazon SQS Developer Guide. */
    receiveMessage: bindOperation(receiveMessageOperation()),
    /** Revokes any permissions in the queue policy that matches the specified Label parameter. Success means AWS accepted the request. */
    removePermission: bindOperation(removePermissionOperation()),
    /** Delivers a message to the specified queue. */
    sendMessage: bindOperation(sendMessageOperation()),
    /** You can use SendMessageBatch to send up to 10 messages to the specified queue by assigning either identical or different values to each message (or by not assigning values at all). This is a batch version of SendMessage. For a FIFO queue, multiple messages within a single batch are enqueued in the order they are sent. */
    sendMessageBatch: bindOperation(sendMessageBatchOperation()),
    /** Sets the value of one or more queue attributes, like a policy. When you change a queue's attributes, the change can take up to 60 seconds for most of the attributes to propagate throughout the Amazon SQS system. Changes made to the MessageRetentionPeriod attribute can take up to 15 minutes and will impact existing messages in the queue potentially causing them to be expired and deleted if the MessageRetentionPeriod is reduced below the age of existing messages. Success means AWS accepted the request. */
    setQueueAttributes: bindOperation(setQueueAttributesOperation()),
    /** Starts an asynchronous task to move messages from a specified source queue to a specified destination queue. */
    startMessageMoveTask: bindOperation(startMessageMoveTaskOperation()),
    /** Add cost allocation tags to the specified Amazon SQS queue. For an overview, see Tagging Your Amazon SQS Queues in the Amazon SQS Developer Guide. Success means AWS accepted the request. */
    tagQueue: bindOperation(tagQueueOperation()),
    /** Remove cost allocation tags from the specified Amazon SQS queue. For an overview, see Tagging Your Amazon SQS Queues in the Amazon SQS Developer Guide. Success means AWS accepted the request. */
    untagQueue: bindOperation(untagQueueOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeadLetterSourceQueuesPages: bindOperationPages(
      listDeadLetterSourceQueuesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueuesPages: bindOperationPages(listQueuesOperationDefinition),
  };
});
