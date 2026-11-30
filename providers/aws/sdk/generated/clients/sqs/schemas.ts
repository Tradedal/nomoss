// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type ChangeMessageVisibilityBatchRequestEntry = {
  readonly Id: string;
  readonly ReceiptHandle: string;
  readonly VisibilityTimeout?: number;
};

export const ChangeMessageVisibilityBatchRequestEntry = Schema.Struct({
  Id: Schema.String,
  ReceiptHandle: Schema.String,
  VisibilityTimeout: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ChangeMessageVisibilityBatchRequestEntry" });

export type ChangeMessageVisibilityBatchResultEntry = { readonly Id: string };

export const ChangeMessageVisibilityBatchResultEntry = Schema.Struct({
  Id: Schema.String,
}).annotate({ identifier: "ChangeMessageVisibilityBatchResultEntry" });

export type BatchResultErrorEntry = {
  readonly Id: string;
  readonly SenderFault: boolean;
  readonly Code: string;
  readonly Message?: string;
};

export const BatchResultErrorEntry = Schema.Struct({
  Id: Schema.String,
  SenderFault: Schema.Boolean.annotate({ default: false }),
  Code: Schema.String,
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BatchResultErrorEntry" });

export type QueueAttributeMap = { readonly [x: string]: string };

export const QueueAttributeMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(
    Schema.Literals([
      "All",
      "Policy",
      "VisibilityTimeout",
      "MaximumMessageSize",
      "MessageRetentionPeriod",
      "ApproximateNumberOfMessages",
      "ApproximateNumberOfMessagesNotVisible",
      "CreatedTimestamp",
      "LastModifiedTimestamp",
      "QueueArn",
      "ApproximateNumberOfMessagesDelayed",
      "DelaySeconds",
      "ReceiveMessageWaitTimeSeconds",
      "RedrivePolicy",
      "FifoQueue",
      "ContentBasedDeduplication",
      "KmsMasterKeyId",
      "KmsDataKeyReusePeriodSeconds",
      "DeduplicationScope",
      "FifoThroughputLimit",
      "RedriveAllowPolicy",
      "SqsManagedSseEnabled",
    ]),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "QueueAttributeMap",
  }),
);

export type TagMap = { readonly [x: string]: string };

export const TagMap = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "TagMap",
  }),
);

export type DeleteMessageBatchRequestEntry = {
  readonly Id: string;
  readonly ReceiptHandle: string;
};

export const DeleteMessageBatchRequestEntry = Schema.Struct({
  Id: Schema.String,
  ReceiptHandle: Schema.String,
}).annotate({ identifier: "DeleteMessageBatchRequestEntry" });

export type DeleteMessageBatchResultEntry = { readonly Id: string };

export const DeleteMessageBatchResultEntry = Schema.Struct({
  Id: Schema.String,
}).annotate({ identifier: "DeleteMessageBatchResultEntry" });

export type QueueAttributeName =
  | "All"
  | "Policy"
  | "VisibilityTimeout"
  | "MaximumMessageSize"
  | "MessageRetentionPeriod"
  | "ApproximateNumberOfMessages"
  | "ApproximateNumberOfMessagesNotVisible"
  | "CreatedTimestamp"
  | "LastModifiedTimestamp"
  | "QueueArn"
  | "ApproximateNumberOfMessagesDelayed"
  | "DelaySeconds"
  | "ReceiveMessageWaitTimeSeconds"
  | "RedrivePolicy"
  | "FifoQueue"
  | "ContentBasedDeduplication"
  | "KmsMasterKeyId"
  | "KmsDataKeyReusePeriodSeconds"
  | "DeduplicationScope"
  | "FifoThroughputLimit"
  | "RedriveAllowPolicy"
  | "SqsManagedSseEnabled";

export const QueueAttributeName = Schema.Literals([
  "All",
  "Policy",
  "VisibilityTimeout",
  "MaximumMessageSize",
  "MessageRetentionPeriod",
  "ApproximateNumberOfMessages",
  "ApproximateNumberOfMessagesNotVisible",
  "CreatedTimestamp",
  "LastModifiedTimestamp",
  "QueueArn",
  "ApproximateNumberOfMessagesDelayed",
  "DelaySeconds",
  "ReceiveMessageWaitTimeSeconds",
  "RedrivePolicy",
  "FifoQueue",
  "ContentBasedDeduplication",
  "KmsMasterKeyId",
  "KmsDataKeyReusePeriodSeconds",
  "DeduplicationScope",
  "FifoThroughputLimit",
  "RedriveAllowPolicy",
  "SqsManagedSseEnabled",
]).annotate({ identifier: "QueueAttributeName" });

export type ListMessageMoveTasksResultEntry = {
  readonly TaskHandle?: string;
  readonly Status?: string;
  readonly SourceArn?: string;
  readonly DestinationArn?: string;
  readonly MaxNumberOfMessagesPerSecond?: number;
  readonly ApproximateNumberOfMessagesMoved?: number;
  readonly ApproximateNumberOfMessagesToMove?: number;
  readonly FailureReason?: string;
  readonly StartedTimestamp?: number;
};

export const ListMessageMoveTasksResultEntry = Schema.Struct({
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
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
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
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ListMessageMoveTasksResultEntry" });

export type MessageSystemAttributeName =
  | "All"
  | "SenderId"
  | "SentTimestamp"
  | "ApproximateReceiveCount"
  | "ApproximateFirstReceiveTimestamp"
  | "SequenceNumber"
  | "MessageDeduplicationId"
  | "MessageGroupId"
  | "AWSTraceHeader"
  | "DeadLetterQueueSourceArn";

export const MessageSystemAttributeName = Schema.Literals([
  "All",
  "SenderId",
  "SentTimestamp",
  "ApproximateReceiveCount",
  "ApproximateFirstReceiveTimestamp",
  "SequenceNumber",
  "MessageDeduplicationId",
  "MessageGroupId",
  "AWSTraceHeader",
  "DeadLetterQueueSourceArn",
]).annotate({ identifier: "MessageSystemAttributeName" });

export type MessageSystemAttributeMap = { readonly [x: string]: string };

export const MessageSystemAttributeMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(
    Schema.Literals([
      "All",
      "SenderId",
      "SentTimestamp",
      "ApproximateReceiveCount",
      "ApproximateFirstReceiveTimestamp",
      "SequenceNumber",
      "MessageDeduplicationId",
      "MessageGroupId",
      "AWSTraceHeader",
      "DeadLetterQueueSourceArn",
    ]),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MessageSystemAttributeMap",
  }),
);

export type MessageAttributeValue = {
  readonly StringValue?: string;
  readonly BinaryValue?: string;
  readonly StringListValues?: globalThis.ReadonlyArray<string>;
  readonly BinaryListValues?: globalThis.ReadonlyArray<string>;
  readonly DataType: string;
};

export const MessageAttributeValue = Schema.Struct({
  StringValue: Schema.optionalKey(Schema.String),
  BinaryValue: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" }),
  ),
  StringListValues: Schema.optionalKey(Schema.Array(Schema.String)),
  BinaryListValues: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ contentEncoding: "byte" })),
  ),
  DataType: Schema.String,
}).annotate({ identifier: "MessageAttributeValue" });

export type MessageBodyAttributeMap = {
  readonly [x: string]: MessageAttributeValue;
};

export const MessageBodyAttributeMap = Schema.Record(
  Schema.String,
  MessageAttributeValue,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MessageBodyAttributeMap",
  }),
);

export type Message = {
  readonly MessageId?: string;
  readonly ReceiptHandle?: string;
  readonly MD5OfBody?: string;
  readonly Body?: string;
  readonly Attributes?: MessageSystemAttributeMap;
  readonly MD5OfMessageAttributes?: string;
  readonly MessageAttributes?: MessageBodyAttributeMap;
};

export const Message = Schema.Struct({
  MessageId: Schema.optionalKey(Schema.String),
  ReceiptHandle: Schema.optionalKey(Schema.String),
  MD5OfBody: Schema.optionalKey(Schema.String),
  Body: Schema.optionalKey(Schema.String),
  Attributes: Schema.optionalKey(MessageSystemAttributeMap),
  MD5OfMessageAttributes: Schema.optionalKey(Schema.String),
  MessageAttributes: Schema.optionalKey(MessageBodyAttributeMap),
}).annotate({ identifier: "Message" });

export type MessageSystemAttributeValue = {
  readonly StringValue?: string;
  readonly BinaryValue?: string;
  readonly StringListValues?: globalThis.ReadonlyArray<string>;
  readonly BinaryListValues?: globalThis.ReadonlyArray<string>;
  readonly DataType: string;
};

export const MessageSystemAttributeValue = Schema.Struct({
  StringValue: Schema.optionalKey(Schema.String),
  BinaryValue: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" }),
  ),
  StringListValues: Schema.optionalKey(Schema.Array(Schema.String)),
  BinaryListValues: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ contentEncoding: "byte" })),
  ),
  DataType: Schema.String,
}).annotate({ identifier: "MessageSystemAttributeValue" });

export type MessageBodySystemAttributeMap = {
  readonly [x: string]: MessageSystemAttributeValue;
};

export const MessageBodySystemAttributeMap = Schema.Record(
  Schema.String,
  MessageSystemAttributeValue,
).check(
  Schema.isPropertyNames(Schema.Literal("AWSTraceHeader")).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MessageBodySystemAttributeMap",
  }),
);

export type SendMessageBatchRequestEntry = {
  readonly Id: string;
  readonly MessageBody: string;
  readonly DelaySeconds?: number;
  readonly MessageAttributes?: MessageBodyAttributeMap;
  readonly MessageSystemAttributes?: MessageBodySystemAttributeMap;
  readonly MessageDeduplicationId?: string;
  readonly MessageGroupId?: string;
};

export const SendMessageBatchRequestEntry = Schema.Struct({
  Id: Schema.String,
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
}).annotate({ identifier: "SendMessageBatchRequestEntry" });

export type SendMessageBatchResultEntry = {
  readonly Id: string;
  readonly MessageId: string;
  readonly MD5OfMessageBody: string;
  readonly MD5OfMessageAttributes?: string;
  readonly MD5OfMessageSystemAttributes?: string;
  readonly SequenceNumber?: string;
};

export const SendMessageBatchResultEntry = Schema.Struct({
  Id: Schema.String,
  MessageId: Schema.String,
  MD5OfMessageBody: Schema.String,
  MD5OfMessageAttributes: Schema.optionalKey(Schema.String),
  MD5OfMessageSystemAttributes: Schema.optionalKey(Schema.String),
  SequenceNumber: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SendMessageBatchResultEntry" });

export type AddPermissionRequest = {
  readonly QueueUrl: string;
  readonly Label: string;
  readonly AWSAccountIds: globalThis.ReadonlyArray<string>;
  readonly Actions: globalThis.ReadonlyArray<string>;
};

export const AddPermissionRequest = Schema.Struct({
  QueueUrl: Schema.String,
  Label: Schema.String,
  AWSAccountIds: Schema.Array(Schema.String),
  Actions: Schema.Array(Schema.String),
});

export type QueueDoesNotExist = { readonly message?: string };

export const QueueDoesNotExist = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnsupportedOperation = { readonly message?: string };

export const UnsupportedOperation = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidSecurity = { readonly message?: string };

export const InvalidSecurity = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OverLimit = { readonly message?: string };

export const OverLimit = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RequestThrottled = { readonly message?: string };

export const RequestThrottled = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidAddress = { readonly message?: string };

export const InvalidAddress = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CancelMessageMoveTaskRequest = { readonly TaskHandle: string };

export const CancelMessageMoveTaskRequest = Schema.Struct({
  TaskHandle: Schema.String,
});

export type CancelMessageMoveTaskResult = {
  readonly ApproximateNumberOfMessagesMoved?: number;
};

export const CancelMessageMoveTaskResult = Schema.Struct({
  ApproximateNumberOfMessagesMoved: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ChangeMessageVisibilityRequest = {
  readonly QueueUrl: string;
  readonly ReceiptHandle: string;
  readonly VisibilityTimeout: number;
};

export const ChangeMessageVisibilityRequest = Schema.Struct({
  QueueUrl: Schema.String,
  ReceiptHandle: Schema.String,
  VisibilityTimeout: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type MessageNotInflight = { readonly [x: string]: Schema.Json };

export const MessageNotInflight = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type ReceiptHandleIsInvalid = { readonly message?: string };

export const ReceiptHandleIsInvalid = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ChangeMessageVisibilityBatchRequest = {
  readonly QueueUrl: string;
  readonly Entries: globalThis.ReadonlyArray<ChangeMessageVisibilityBatchRequestEntry>;
};

export const ChangeMessageVisibilityBatchRequest = Schema.Struct({
  QueueUrl: Schema.String,
  Entries: Schema.Array(ChangeMessageVisibilityBatchRequestEntry),
});

export type ChangeMessageVisibilityBatchResult = {
  readonly Successful: globalThis.ReadonlyArray<ChangeMessageVisibilityBatchResultEntry>;
  readonly Failed: globalThis.ReadonlyArray<BatchResultErrorEntry>;
};

export const ChangeMessageVisibilityBatchResult = Schema.Struct({
  Successful: Schema.Array(ChangeMessageVisibilityBatchResultEntry),
  Failed: Schema.Array(BatchResultErrorEntry),
});

export type BatchEntryIdsNotDistinct = { readonly message?: string };

export const BatchEntryIdsNotDistinct = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type EmptyBatchRequest = { readonly message?: string };

export const EmptyBatchRequest = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidBatchEntryId = { readonly message?: string };

export const InvalidBatchEntryId = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyEntriesInBatchRequest = { readonly message?: string };

export const TooManyEntriesInBatchRequest = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateQueueRequest = {
  readonly QueueName: string;
  readonly Attributes?: QueueAttributeMap;
  readonly tags?: TagMap;
};

export const CreateQueueRequest = Schema.Struct({
  QueueName: Schema.String,
  Attributes: Schema.optionalKey(QueueAttributeMap),
  tags: Schema.optionalKey(TagMap),
});

export type CreateQueueResult = { readonly QueueUrl?: string };

export const CreateQueueResult = Schema.Struct({
  QueueUrl: Schema.optionalKey(Schema.String),
});

export type InvalidAttributeName = { readonly message?: string };

export const InvalidAttributeName = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidAttributeValue = { readonly message?: string };

export const InvalidAttributeValue = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type QueueDeletedRecently = { readonly message?: string };

export const QueueDeletedRecently = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type QueueNameExists = { readonly message?: string };

export const QueueNameExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteMessageRequest = {
  readonly QueueUrl: string;
  readonly ReceiptHandle: string;
};

export const DeleteMessageRequest = Schema.Struct({
  QueueUrl: Schema.String,
  ReceiptHandle: Schema.String,
});

export type InvalidIdFormat = { readonly [x: string]: Schema.Json };

export const InvalidIdFormat = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DeleteMessageBatchRequest = {
  readonly QueueUrl: string;
  readonly Entries: globalThis.ReadonlyArray<DeleteMessageBatchRequestEntry>;
};

export const DeleteMessageBatchRequest = Schema.Struct({
  QueueUrl: Schema.String,
  Entries: Schema.Array(DeleteMessageBatchRequestEntry),
});

export type DeleteMessageBatchResult = {
  readonly Successful: globalThis.ReadonlyArray<DeleteMessageBatchResultEntry>;
  readonly Failed: globalThis.ReadonlyArray<BatchResultErrorEntry>;
};

export const DeleteMessageBatchResult = Schema.Struct({
  Successful: Schema.Array(DeleteMessageBatchResultEntry),
  Failed: Schema.Array(BatchResultErrorEntry),
});

export type DeleteQueueRequest = { readonly QueueUrl: string };

export const DeleteQueueRequest = Schema.Struct({ QueueUrl: Schema.String });

export type GetQueueAttributesRequest = {
  readonly QueueUrl: string;
  readonly AttributeNames?: globalThis.ReadonlyArray<QueueAttributeName>;
};

export const GetQueueAttributesRequest = Schema.Struct({
  QueueUrl: Schema.String,
  AttributeNames: Schema.optionalKey(Schema.Array(QueueAttributeName)),
});

export type GetQueueAttributesResult = {
  readonly Attributes?: QueueAttributeMap;
};

export const GetQueueAttributesResult = Schema.Struct({
  Attributes: Schema.optionalKey(QueueAttributeMap),
});

export type GetQueueUrlRequest = {
  readonly QueueName: string;
  readonly QueueOwnerAWSAccountId?: string;
};

export const GetQueueUrlRequest = Schema.Struct({
  QueueName: Schema.String,
  QueueOwnerAWSAccountId: Schema.optionalKey(Schema.String),
});

export type GetQueueUrlResult = { readonly QueueUrl?: string };

export const GetQueueUrlResult = Schema.Struct({
  QueueUrl: Schema.optionalKey(Schema.String),
});

export type ListDeadLetterSourceQueuesRequest = {
  readonly QueueUrl: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListDeadLetterSourceQueuesRequest = Schema.Struct({
  QueueUrl: Schema.String,
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ListDeadLetterSourceQueuesResult = {
  readonly queueUrls: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const ListDeadLetterSourceQueuesResult = Schema.Struct({
  queueUrls: Schema.Array(Schema.String),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListMessageMoveTasksRequest = {
  readonly SourceArn: string;
  readonly MaxResults?: number;
};

export const ListMessageMoveTasksRequest = Schema.Struct({
  SourceArn: Schema.String,
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ListMessageMoveTasksResult = {
  readonly Results?: globalThis.ReadonlyArray<ListMessageMoveTasksResultEntry>;
};

export const ListMessageMoveTasksResult = Schema.Struct({
  Results: Schema.optionalKey(Schema.Array(ListMessageMoveTasksResultEntry)),
});

export type ListQueueTagsRequest = { readonly QueueUrl: string };

export const ListQueueTagsRequest = Schema.Struct({ QueueUrl: Schema.String });

export type ListQueueTagsResult = { readonly Tags?: TagMap };

export const ListQueueTagsResult = Schema.Struct({
  Tags: Schema.optionalKey(TagMap),
});

export type ListQueuesRequest = {
  readonly QueueNamePrefix?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListQueuesRequest = Schema.Struct({
  QueueNamePrefix: Schema.optionalKey(Schema.String),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type ListQueuesResult = {
  readonly QueueUrls?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const ListQueuesResult = Schema.Struct({
  QueueUrls: Schema.optionalKey(Schema.Array(Schema.String)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type PurgeQueueRequest = { readonly QueueUrl: string };

export const PurgeQueueRequest = Schema.Struct({ QueueUrl: Schema.String });

export type PurgeQueueInProgress = { readonly message?: string };

export const PurgeQueueInProgress = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ReceiveMessageRequest = {
  readonly QueueUrl: string;
  readonly AttributeNames?: globalThis.ReadonlyArray<QueueAttributeName>;
  readonly MessageSystemAttributeNames?: globalThis.ReadonlyArray<MessageSystemAttributeName>;
  readonly MessageAttributeNames?: globalThis.ReadonlyArray<string>;
  readonly MaxNumberOfMessages?: number;
  readonly VisibilityTimeout?: number;
  readonly WaitTimeSeconds?: number;
  readonly ReceiveRequestAttemptId?: string;
};

export const ReceiveMessageRequest = Schema.Struct({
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
});

export type ReceiveMessageResult = {
  readonly Messages?: globalThis.ReadonlyArray<Message>;
};

export const ReceiveMessageResult = Schema.Struct({
  Messages: Schema.optionalKey(Schema.Array(Message)),
});

export type KmsAccessDenied = { readonly message?: string };

export const KmsAccessDenied = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsDisabled = { readonly message?: string };

export const KmsDisabled = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsInvalidKeyUsage = { readonly message?: string };

export const KmsInvalidKeyUsage = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsInvalidState = { readonly message?: string };

export const KmsInvalidState = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsNotFound = { readonly message?: string };

export const KmsNotFound = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsThrottled = { readonly message?: string };

export const KmsThrottled = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsOptInRequired = { readonly message?: string };

export const KmsOptInRequired = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RemovePermissionRequest = {
  readonly QueueUrl: string;
  readonly Label: string;
};

export const RemovePermissionRequest = Schema.Struct({
  QueueUrl: Schema.String,
  Label: Schema.String,
});

export type SendMessageRequest = {
  readonly QueueUrl: string;
  readonly MessageBody: string;
  readonly DelaySeconds?: number;
  readonly MessageAttributes?: MessageBodyAttributeMap;
  readonly MessageSystemAttributes?: MessageBodySystemAttributeMap;
  readonly MessageDeduplicationId?: string;
  readonly MessageGroupId?: string;
};

export const SendMessageRequest = Schema.Struct({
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
});

export type SendMessageResult = {
  readonly MD5OfMessageBody?: string;
  readonly MD5OfMessageAttributes?: string;
  readonly MD5OfMessageSystemAttributes?: string;
  readonly MessageId?: string;
  readonly SequenceNumber?: string;
};

export const SendMessageResult = Schema.Struct({
  MD5OfMessageBody: Schema.optionalKey(Schema.String),
  MD5OfMessageAttributes: Schema.optionalKey(Schema.String),
  MD5OfMessageSystemAttributes: Schema.optionalKey(Schema.String),
  MessageId: Schema.optionalKey(Schema.String),
  SequenceNumber: Schema.optionalKey(Schema.String),
});

export type InvalidMessageContents = { readonly message?: string };

export const InvalidMessageContents = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SendMessageBatchRequest = {
  readonly QueueUrl: string;
  readonly Entries: globalThis.ReadonlyArray<SendMessageBatchRequestEntry>;
};

export const SendMessageBatchRequest = Schema.Struct({
  QueueUrl: Schema.String,
  Entries: Schema.Array(SendMessageBatchRequestEntry),
});

export type SendMessageBatchResult = {
  readonly Successful: globalThis.ReadonlyArray<SendMessageBatchResultEntry>;
  readonly Failed: globalThis.ReadonlyArray<BatchResultErrorEntry>;
};

export const SendMessageBatchResult = Schema.Struct({
  Successful: Schema.Array(SendMessageBatchResultEntry),
  Failed: Schema.Array(BatchResultErrorEntry),
});

export type BatchRequestTooLong = { readonly message?: string };

export const BatchRequestTooLong = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SetQueueAttributesRequest = {
  readonly QueueUrl: string;
  readonly Attributes: QueueAttributeMap;
};

export const SetQueueAttributesRequest = Schema.Struct({
  QueueUrl: Schema.String,
  Attributes: QueueAttributeMap,
});

export type StartMessageMoveTaskRequest = {
  readonly SourceArn: string;
  readonly DestinationArn?: string;
  readonly MaxNumberOfMessagesPerSecond?: number;
};

export const StartMessageMoveTaskRequest = Schema.Struct({
  SourceArn: Schema.String,
  DestinationArn: Schema.optionalKey(Schema.String),
  MaxNumberOfMessagesPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type StartMessageMoveTaskResult = { readonly TaskHandle?: string };

export const StartMessageMoveTaskResult = Schema.Struct({
  TaskHandle: Schema.optionalKey(Schema.String),
});

export type TagQueueRequest = {
  readonly QueueUrl: string;
  readonly Tags: TagMap;
};

export const TagQueueRequest = Schema.Struct({
  QueueUrl: Schema.String,
  Tags: TagMap,
});

export type UntagQueueRequest = {
  readonly QueueUrl: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagQueueRequest = Schema.Struct({
  QueueUrl: Schema.String,
  TagKeys: Schema.Array(Schema.String),
});
