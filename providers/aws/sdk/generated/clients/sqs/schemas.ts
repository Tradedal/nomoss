// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const AddPermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
    Label: Schema.String,
    AWSAccountIds: Schema.Array(Schema.String),
    Actions: Schema.Array(Schema.String),
  }),
);

export type AddPermissionRequest = typeof AddPermissionRequest.Type;

export const QueueDoesNotExist = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }),
);

export type QueueDoesNotExist = typeof QueueDoesNotExist.Type;

export const UnsupportedOperation = QueueDoesNotExist;

export type UnsupportedOperation = typeof UnsupportedOperation.Type;

export const InvalidSecurity = QueueDoesNotExist;

export type InvalidSecurity = typeof InvalidSecurity.Type;

export const OverLimit = QueueDoesNotExist;

export type OverLimit = typeof OverLimit.Type;

export const RequestThrottled = QueueDoesNotExist;

export type RequestThrottled = typeof RequestThrottled.Type;

export const InvalidAddress = QueueDoesNotExist;

export type InvalidAddress = typeof InvalidAddress.Type;

export const CancelMessageMoveTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TaskHandle: Schema.String,
    }),
);

export type CancelMessageMoveTaskRequest =
  typeof CancelMessageMoveTaskRequest.Type;

export const CancelMessageMoveTaskResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ApproximateNumberOfMessagesMoved: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
);

export type CancelMessageMoveTaskResult =
  typeof CancelMessageMoveTaskResult.Type;

export const ResourceNotFoundException = QueueDoesNotExist;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ChangeMessageVisibilityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      QueueUrl: Schema.String,
      ReceiptHandle: Schema.String,
      VisibilityTimeout: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    }),
);

export type ChangeMessageVisibilityRequest =
  typeof ChangeMessageVisibilityRequest.Type;

export const MessageNotInflight = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
);

export type MessageNotInflight = typeof MessageNotInflight.Type;

export const ReceiptHandleIsInvalid = QueueDoesNotExist;

export type ReceiptHandleIsInvalid = typeof ReceiptHandleIsInvalid.Type;

export const BatchEntryIdsNotDistinct = QueueDoesNotExist;

export type BatchEntryIdsNotDistinct = typeof BatchEntryIdsNotDistinct.Type;

export const EmptyBatchRequest = QueueDoesNotExist;

export type EmptyBatchRequest = typeof EmptyBatchRequest.Type;

export const InvalidBatchEntryId = QueueDoesNotExist;

export type InvalidBatchEntryId = typeof InvalidBatchEntryId.Type;

export const TooManyEntriesInBatchRequest = QueueDoesNotExist;

export type TooManyEntriesInBatchRequest =
  typeof TooManyEntriesInBatchRequest.Type;

export const CreateQueueResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.optionalKey(Schema.String),
  }),
);

export type CreateQueueResult = typeof CreateQueueResult.Type;

export const InvalidAttributeName = QueueDoesNotExist;

export type InvalidAttributeName = typeof InvalidAttributeName.Type;

export const InvalidAttributeValue = QueueDoesNotExist;

export type InvalidAttributeValue = typeof InvalidAttributeValue.Type;

export const QueueDeletedRecently = QueueDoesNotExist;

export type QueueDeletedRecently = typeof QueueDeletedRecently.Type;

export const QueueNameExists = QueueDoesNotExist;

export type QueueNameExists = typeof QueueNameExists.Type;

export const DeleteMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
    ReceiptHandle: Schema.String,
  }),
);

export type DeleteMessageRequest = typeof DeleteMessageRequest.Type;

export const InvalidIdFormat = MessageNotInflight;

export type InvalidIdFormat = typeof InvalidIdFormat.Type;

export const DeleteQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
  }),
);

export type DeleteQueueRequest = typeof DeleteQueueRequest.Type;

export const GetQueueUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueName: Schema.String,
    QueueOwnerAWSAccountId: Schema.optionalKey(Schema.String),
  }),
);

export type GetQueueUrlRequest = typeof GetQueueUrlRequest.Type;

export const GetQueueUrlResult = CreateQueueResult;

export type GetQueueUrlResult = typeof GetQueueUrlResult.Type;

export const ListDeadLetterSourceQueuesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      QueueUrl: Schema.String,
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
  );

export type ListDeadLetterSourceQueuesRequest =
  typeof ListDeadLetterSourceQueuesRequest.Type;

export const ListDeadLetterSourceQueuesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      queueUrls: Schema.Array(Schema.String),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListDeadLetterSourceQueuesResult =
  typeof ListDeadLetterSourceQueuesResult.Type;

export const ListMessageMoveTasksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceArn: Schema.String,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
);

export type ListMessageMoveTasksRequest =
  typeof ListMessageMoveTasksRequest.Type;

export const ListQueueTagsRequest = DeleteQueueRequest;

export type ListQueueTagsRequest = typeof ListQueueTagsRequest.Type;

export const ListQueuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueNamePrefix: Schema.optionalKey(Schema.String),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }),
);

export type ListQueuesRequest = typeof ListQueuesRequest.Type;

export const ListQueuesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrls: Schema.optionalKey(Schema.Array(Schema.String)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListQueuesResult = typeof ListQueuesResult.Type;

export const PurgeQueueRequest = DeleteQueueRequest;

export type PurgeQueueRequest = typeof PurgeQueueRequest.Type;

export const PurgeQueueInProgress = QueueDoesNotExist;

export type PurgeQueueInProgress = typeof PurgeQueueInProgress.Type;

export const KmsAccessDenied = QueueDoesNotExist;

export type KmsAccessDenied = typeof KmsAccessDenied.Type;

export const KmsDisabled = QueueDoesNotExist;

export type KmsDisabled = typeof KmsDisabled.Type;

export const KmsInvalidKeyUsage = QueueDoesNotExist;

export type KmsInvalidKeyUsage = typeof KmsInvalidKeyUsage.Type;

export const KmsInvalidState = QueueDoesNotExist;

export type KmsInvalidState = typeof KmsInvalidState.Type;

export const KmsNotFound = QueueDoesNotExist;

export type KmsNotFound = typeof KmsNotFound.Type;

export const KmsThrottled = QueueDoesNotExist;

export type KmsThrottled = typeof KmsThrottled.Type;

export const KmsOptInRequired = QueueDoesNotExist;

export type KmsOptInRequired = typeof KmsOptInRequired.Type;

export const RemovePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
    Label: Schema.String,
  }),
);

export type RemovePermissionRequest = typeof RemovePermissionRequest.Type;

export const SendMessageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MD5OfMessageBody: Schema.optionalKey(Schema.String),
    MD5OfMessageAttributes: Schema.optionalKey(Schema.String),
    MD5OfMessageSystemAttributes: Schema.optionalKey(Schema.String),
    MessageId: Schema.optionalKey(Schema.String),
    SequenceNumber: Schema.optionalKey(Schema.String),
  }),
);

export type SendMessageResult = typeof SendMessageResult.Type;

export const InvalidMessageContents = QueueDoesNotExist;

export type InvalidMessageContents = typeof InvalidMessageContents.Type;

export const BatchRequestTooLong = QueueDoesNotExist;

export type BatchRequestTooLong = typeof BatchRequestTooLong.Type;

export const StartMessageMoveTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceArn: Schema.String,
      DestinationArn: Schema.optionalKey(Schema.String),
      MaxNumberOfMessagesPerSecond: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
);

export type StartMessageMoveTaskRequest =
  typeof StartMessageMoveTaskRequest.Type;

export const StartMessageMoveTaskResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskHandle: Schema.optionalKey(Schema.String),
  }),
);

export type StartMessageMoveTaskResult = typeof StartMessageMoveTaskResult.Type;

export const UntagQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
    TagKeys: Schema.Array(Schema.String),
  }),
);

export type UntagQueueRequest = typeof UntagQueueRequest.Type;

export const ChangeMessageVisibilityBatchRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: Schema.String,
      ReceiptHandle: Schema.String,
      VisibilityTimeout: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "ChangeMessageVisibilityBatchRequestEntry" }),
  );

export type ChangeMessageVisibilityBatchRequestEntry =
  typeof ChangeMessageVisibilityBatchRequestEntry.Type;

export const ChangeMessageVisibilityBatchResultEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: Schema.String,
    }).annotate({ identifier: "ChangeMessageVisibilityBatchResultEntry" }),
  );

export type ChangeMessageVisibilityBatchResultEntry =
  typeof ChangeMessageVisibilityBatchResultEntry.Type;

export const BatchResultErrorEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    SenderFault: Schema.Boolean.annotate({ default: false }),
    Code: Schema.String,
    Message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "BatchResultErrorEntry" }),
);

export type BatchResultErrorEntry = typeof BatchResultErrorEntry.Type;

export const QueueAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(
      Schema.Union([
        Schema.Literal("All"),
        Schema.Literal("Policy"),
        Schema.Literal("VisibilityTimeout"),
        Schema.Literal("MaximumMessageSize"),
        Schema.Literal("MessageRetentionPeriod"),
        Schema.Literal("ApproximateNumberOfMessages"),
        Schema.Literal("ApproximateNumberOfMessagesNotVisible"),
        Schema.Literal("CreatedTimestamp"),
        Schema.Literal("LastModifiedTimestamp"),
        Schema.Literal("QueueArn"),
        Schema.Literal("ApproximateNumberOfMessagesDelayed"),
        Schema.Literal("DelaySeconds"),
        Schema.Literal("ReceiveMessageWaitTimeSeconds"),
        Schema.Literal("RedrivePolicy"),
        Schema.Literal("FifoQueue"),
        Schema.Literal("ContentBasedDeduplication"),
        Schema.Literal("KmsMasterKeyId"),
        Schema.Literal("KmsDataKeyReusePeriodSeconds"),
        Schema.Literal("DeduplicationScope"),
        Schema.Literal("FifoThroughputLimit"),
        Schema.Literal("RedriveAllowPolicy"),
        Schema.Literal("SqsManagedSseEnabled"),
      ]),
    ).annotate({
      identifier: "QueueAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QueueAttributeMap = typeof QueueAttributeMap.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const DeleteMessageBatchRequestEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.String,
      ReceiptHandle: Schema.String,
    }).annotate({ identifier: "DeleteMessageBatchRequestEntry" }),
);

export type DeleteMessageBatchRequestEntry =
  typeof DeleteMessageBatchRequestEntry.Type;

export const DeleteMessageBatchResultEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.String,
    }).annotate({ identifier: "DeleteMessageBatchResultEntry" }),
);

export type DeleteMessageBatchResultEntry =
  typeof DeleteMessageBatchResultEntry.Type;

export const QueueAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("All"),
    Schema.Literal("Policy"),
    Schema.Literal("VisibilityTimeout"),
    Schema.Literal("MaximumMessageSize"),
    Schema.Literal("MessageRetentionPeriod"),
    Schema.Literal("ApproximateNumberOfMessages"),
    Schema.Literal("ApproximateNumberOfMessagesNotVisible"),
    Schema.Literal("CreatedTimestamp"),
    Schema.Literal("LastModifiedTimestamp"),
    Schema.Literal("QueueArn"),
    Schema.Literal("ApproximateNumberOfMessagesDelayed"),
    Schema.Literal("DelaySeconds"),
    Schema.Literal("ReceiveMessageWaitTimeSeconds"),
    Schema.Literal("RedrivePolicy"),
    Schema.Literal("FifoQueue"),
    Schema.Literal("ContentBasedDeduplication"),
    Schema.Literal("KmsMasterKeyId"),
    Schema.Literal("KmsDataKeyReusePeriodSeconds"),
    Schema.Literal("DeduplicationScope"),
    Schema.Literal("FifoThroughputLimit"),
    Schema.Literal("RedriveAllowPolicy"),
    Schema.Literal("SqsManagedSseEnabled"),
  ]).annotate({ identifier: "QueueAttributeName" }),
);

export type QueueAttributeName = typeof QueueAttributeName.Type;

export const ListMessageMoveTasksResultEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TaskHandle: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(Schema.String),
      SourceArn: Schema.optionalKey(Schema.String),
      DestinationArn: Schema.optionalKey(Schema.String),
      MaxNumberOfMessagesPerSecond: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      ApproximateNumberOfMessagesMoved: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      ApproximateNumberOfMessagesToMove: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      FailureReason: Schema.optionalKey(Schema.String),
      StartedTimestamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "ListMessageMoveTasksResultEntry" }),
);

export type ListMessageMoveTasksResultEntry =
  typeof ListMessageMoveTasksResultEntry.Type;

export const MessageSystemAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("All"),
    Schema.Literal("SenderId"),
    Schema.Literal("SentTimestamp"),
    Schema.Literal("ApproximateReceiveCount"),
    Schema.Literal("ApproximateFirstReceiveTimestamp"),
    Schema.Literal("SequenceNumber"),
    Schema.Literal("MessageDeduplicationId"),
    Schema.Literal("MessageGroupId"),
    Schema.Literal("AWSTraceHeader"),
    Schema.Literal("DeadLetterQueueSourceArn"),
  ]).annotate({ identifier: "MessageSystemAttributeName" }),
);

export type MessageSystemAttributeName = typeof MessageSystemAttributeName.Type;

export const SendMessageBatchResultEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.String,
      MessageId: Schema.String,
      MD5OfMessageBody: Schema.String,
      MD5OfMessageAttributes: Schema.optionalKey(Schema.String),
      MD5OfMessageSystemAttributes: Schema.optionalKey(Schema.String),
      SequenceNumber: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "SendMessageBatchResultEntry" }),
);

export type SendMessageBatchResultEntry =
  typeof SendMessageBatchResultEntry.Type;

export const MessageSystemAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(
      Schema.Union([
        Schema.Literal("All"),
        Schema.Literal("SenderId"),
        Schema.Literal("SentTimestamp"),
        Schema.Literal("ApproximateReceiveCount"),
        Schema.Literal("ApproximateFirstReceiveTimestamp"),
        Schema.Literal("SequenceNumber"),
        Schema.Literal("MessageDeduplicationId"),
        Schema.Literal("MessageGroupId"),
        Schema.Literal("AWSTraceHeader"),
        Schema.Literal("DeadLetterQueueSourceArn"),
      ]),
    ).annotate({
      identifier: "MessageSystemAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MessageSystemAttributeMap = typeof MessageSystemAttributeMap.Type;

export const MessageAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StringValue: Schema.optionalKey(Schema.String),
    BinaryValue: Schema.optionalKey(Schema.String),
    StringListValues: Schema.optionalKey(Schema.Array(Schema.String)),
    BinaryListValues: Schema.optionalKey(Schema.Array(Schema.String)),
    DataType: Schema.String,
  }).annotate({ identifier: "MessageAttributeValue" }),
);

export type MessageAttributeValue = typeof MessageAttributeValue.Type;

export const MessageSystemAttributeValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StringValue: Schema.optionalKey(Schema.String),
      BinaryValue: Schema.optionalKey(Schema.String),
      StringListValues: Schema.optionalKey(Schema.Array(Schema.String)),
      BinaryListValues: Schema.optionalKey(Schema.Array(Schema.String)),
      DataType: Schema.String,
    }).annotate({ identifier: "MessageSystemAttributeValue" }),
);

export type MessageSystemAttributeValue =
  typeof MessageSystemAttributeValue.Type;

export const ChangeMessageVisibilityBatchRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      QueueUrl: Schema.String,
      Entries: Schema.Array(ChangeMessageVisibilityBatchRequestEntry),
    }),
  );

export type ChangeMessageVisibilityBatchRequest =
  typeof ChangeMessageVisibilityBatchRequest.Type;

export const ChangeMessageVisibilityBatchResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Successful: Schema.Array(ChangeMessageVisibilityBatchResultEntry),
      Failed: Schema.Array(BatchResultErrorEntry),
    }),
  );

export type ChangeMessageVisibilityBatchResult =
  typeof ChangeMessageVisibilityBatchResult.Type;

export const GetQueueAttributesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Attributes: Schema.optionalKey(QueueAttributeMap),
  }),
);

export type GetQueueAttributesResult = typeof GetQueueAttributesResult.Type;

export const SetQueueAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
    Attributes: QueueAttributeMap,
  }),
);

export type SetQueueAttributesRequest = typeof SetQueueAttributesRequest.Type;

export const CreateQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueName: Schema.String,
    Attributes: Schema.optionalKey(QueueAttributeMap),
    tags: Schema.optionalKey(TagMap),
  }),
);

export type CreateQueueRequest = typeof CreateQueueRequest.Type;

export const ListQueueTagsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tags: Schema.optionalKey(TagMap),
  }),
);

export type ListQueueTagsResult = typeof ListQueueTagsResult.Type;

export const TagQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
    Tags: TagMap,
  }),
);

export type TagQueueRequest = typeof TagQueueRequest.Type;

export const DeleteMessageBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
    Entries: Schema.Array(DeleteMessageBatchRequestEntry),
  }),
);

export type DeleteMessageBatchRequest = typeof DeleteMessageBatchRequest.Type;

export const DeleteMessageBatchResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Successful: Schema.Array(DeleteMessageBatchResultEntry),
    Failed: Schema.Array(BatchResultErrorEntry),
  }),
);

export type DeleteMessageBatchResult = typeof DeleteMessageBatchResult.Type;

export const GetQueueAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
    AttributeNames: Schema.optionalKey(Schema.Array(QueueAttributeName)),
  }),
);

export type GetQueueAttributesRequest = typeof GetQueueAttributesRequest.Type;

export const ListMessageMoveTasksResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Results: Schema.optionalKey(Schema.Array(ListMessageMoveTasksResultEntry)),
  }),
);

export type ListMessageMoveTasksResult = typeof ListMessageMoveTasksResult.Type;

export const ReceiveMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
    AttributeNames: Schema.optionalKey(Schema.Array(QueueAttributeName)),
    MessageSystemAttributeNames: Schema.optionalKey(
      Schema.Array(MessageSystemAttributeName),
    ),
    MessageAttributeNames: Schema.optionalKey(Schema.Array(Schema.String)),
    MaxNumberOfMessages: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    VisibilityTimeout: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    WaitTimeSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ReceiveRequestAttemptId: Schema.optionalKey(Schema.String),
  }),
);

export type ReceiveMessageRequest = typeof ReceiveMessageRequest.Type;

export const SendMessageBatchResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Successful: Schema.Array(SendMessageBatchResultEntry),
    Failed: Schema.Array(BatchResultErrorEntry),
  }),
);

export type SendMessageBatchResult = typeof SendMessageBatchResult.Type;

export const MessageBodyAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, MessageAttributeValue).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MessageBodyAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MessageBodyAttributeMap = typeof MessageBodyAttributeMap.Type;

export const MessageBodySystemAttributeMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, MessageSystemAttributeValue).check(
      Schema.isPropertyNames(Schema.Literal("AWSTraceHeader")).annotate({
        identifier: "MessageBodySystemAttributeMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type MessageBodySystemAttributeMap =
  typeof MessageBodySystemAttributeMap.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MessageId: Schema.optionalKey(Schema.String),
    ReceiptHandle: Schema.optionalKey(Schema.String),
    MD5OfBody: Schema.optionalKey(Schema.String),
    Body: Schema.optionalKey(Schema.String),
    Attributes: Schema.optionalKey(MessageSystemAttributeMap),
    MD5OfMessageAttributes: Schema.optionalKey(Schema.String),
    MessageAttributes: Schema.optionalKey(MessageBodyAttributeMap),
  }).annotate({ identifier: "Message" }),
);

export type Message = typeof Message.Type;

export const SendMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
    MessageBody: Schema.String,
    DelaySeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    MessageAttributes: Schema.optionalKey(MessageBodyAttributeMap),
    MessageSystemAttributes: Schema.optionalKey(MessageBodySystemAttributeMap),
    MessageDeduplicationId: Schema.optionalKey(Schema.String),
    MessageGroupId: Schema.optionalKey(Schema.String),
  }),
);

export type SendMessageRequest = typeof SendMessageRequest.Type;

export const SendMessageBatchRequestEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.String,
      MessageBody: Schema.String,
      DelaySeconds: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      MessageAttributes: Schema.optionalKey(MessageBodyAttributeMap),
      MessageSystemAttributes: Schema.optionalKey(
        MessageBodySystemAttributeMap,
      ),
      MessageDeduplicationId: Schema.optionalKey(Schema.String),
      MessageGroupId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "SendMessageBatchRequestEntry" }),
);

export type SendMessageBatchRequestEntry =
  typeof SendMessageBatchRequestEntry.Type;

export const ReceiveMessageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Messages: Schema.optionalKey(Schema.Array(Message)),
  }),
);

export type ReceiveMessageResult = typeof ReceiveMessageResult.Type;

export const SendMessageBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueueUrl: Schema.String,
    Entries: Schema.Array(SendMessageBatchRequestEntry),
  }),
);

export type SendMessageBatchRequest = typeof SendMessageBatchRequest.Type;
