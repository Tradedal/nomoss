// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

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

const sqsErrors = {
  QueueDoesNotExist: {
    name: "QueueDoesNotExist",
    code: "AWS.SimpleQueueService.NonExistentQueue",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: QueueDoesNotExist,
  },
  UnsupportedOperation: {
    name: "UnsupportedOperation",
    code: "AWS.SimpleQueueService.UnsupportedOperation",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedOperation,
  },
  InvalidSecurity: {
    name: "InvalidSecurity",
    code: "InvalidSecurity",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: InvalidSecurity,
  },
  OverLimit: {
    name: "OverLimit",
    code: "OverLimit",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: OverLimit,
  },
  RequestThrottled: {
    name: "RequestThrottled",
    code: "RequestThrottled",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: RequestThrottled,
  },
  InvalidAddress: {
    name: "InvalidAddress",
    code: "InvalidAddress",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: InvalidAddress,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    code: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  MessageNotInflight: {
    name: "MessageNotInflight",
    code: "AWS.SimpleQueueService.MessageNotInflight",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MessageNotInflight,
  },
  ReceiptHandleIsInvalid: {
    name: "ReceiptHandleIsInvalid",
    code: "ReceiptHandleIsInvalid",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ReceiptHandleIsInvalid,
  },
  BatchEntryIdsNotDistinct: {
    name: "BatchEntryIdsNotDistinct",
    code: "AWS.SimpleQueueService.BatchEntryIdsNotDistinct",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BatchEntryIdsNotDistinct,
  },
  EmptyBatchRequest: {
    name: "EmptyBatchRequest",
    code: "AWS.SimpleQueueService.EmptyBatchRequest",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EmptyBatchRequest,
  },
  InvalidBatchEntryId: {
    name: "InvalidBatchEntryId",
    code: "AWS.SimpleQueueService.InvalidBatchEntryId",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidBatchEntryId,
  },
  TooManyEntriesInBatchRequest: {
    name: "TooManyEntriesInBatchRequest",
    code: "AWS.SimpleQueueService.TooManyEntriesInBatchRequest",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyEntriesInBatchRequest,
  },
  InvalidAttributeName: {
    name: "InvalidAttributeName",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidAttributeName,
  },
  InvalidAttributeValue: {
    name: "InvalidAttributeValue",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidAttributeValue,
  },
  QueueDeletedRecently: {
    name: "QueueDeletedRecently",
    code: "AWS.SimpleQueueService.QueueDeletedRecently",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: QueueDeletedRecently,
  },
  QueueNameExists: {
    name: "QueueNameExists",
    code: "QueueAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: QueueNameExists,
  },
  InvalidIdFormat: {
    name: "InvalidIdFormat",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidIdFormat,
  },
  PurgeQueueInProgress: {
    name: "PurgeQueueInProgress",
    code: "AWS.SimpleQueueService.PurgeQueueInProgress",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: PurgeQueueInProgress,
  },
  KmsAccessDenied: {
    name: "KmsAccessDenied",
    code: "KMS.AccessDeniedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsAccessDenied,
  },
  KmsDisabled: {
    name: "KmsDisabled",
    code: "KMS.DisabledException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsDisabled,
  },
  KmsInvalidKeyUsage: {
    name: "KmsInvalidKeyUsage",
    code: "KMS.InvalidKeyUsageException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsInvalidKeyUsage,
  },
  KmsInvalidState: {
    name: "KmsInvalidState",
    code: "KMS.InvalidStateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsInvalidState,
  },
  KmsNotFound: {
    name: "KmsNotFound",
    code: "KMS.NotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsNotFound,
  },
  KmsThrottled: {
    name: "KmsThrottled",
    code: "KMS.ThrottlingException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsThrottled,
  },
  KmsOptInRequired: {
    name: "KmsOptInRequired",
    code: "KMS.OptInRequired",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: KmsOptInRequired,
  },
  InvalidMessageContents: {
    name: "InvalidMessageContents",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidMessageContents,
  },
  BatchRequestTooLong: {
    name: "BatchRequestTooLong",
    code: "AWS.SimpleQueueService.BatchRequestTooLong",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BatchRequestTooLong,
  },
};

const addPermissionOperation = {
  name: "AddPermission",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.AddPermission",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AddPermissionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: AddPermissionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.OverLimit,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const cancelMessageMoveTaskOperation = {
  name: "CancelMessageMoveTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.CancelMessageMoveTask",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CancelMessageMoveTaskRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CancelMessageMoveTaskRequest,
  output: CancelMessageMoveTaskResult,
  errors: [
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
    sqsErrors.ResourceNotFoundException,
  ],
} as const;

const changeMessageVisibilityOperation = {
  name: "ChangeMessageVisibility",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.ChangeMessageVisibility",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ChangeMessageVisibilityRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ChangeMessageVisibilityRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    sqsErrors.MessageNotInflight,
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
    sqsErrors.ReceiptHandleIsInvalid,
  ],
} as const;

const changeMessageVisibilityBatchOperation = {
  name: "ChangeMessageVisibilityBatch",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.ChangeMessageVisibilityBatch",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ChangeMessageVisibilityBatchRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ChangeMessageVisibilityBatchRequest,
  output: ChangeMessageVisibilityBatchResult,
  errors: [
    sqsErrors.BatchEntryIdsNotDistinct,
    sqsErrors.EmptyBatchRequest,
    sqsErrors.InvalidBatchEntryId,
    sqsErrors.QueueDoesNotExist,
    sqsErrors.TooManyEntriesInBatchRequest,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const createQueueOperation = {
  name: "CreateQueue",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.CreateQueue",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateQueueRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateQueueRequest,
  output: CreateQueueResult,
  errors: [
    sqsErrors.InvalidAttributeName,
    sqsErrors.InvalidAttributeValue,
    sqsErrors.QueueDeletedRecently,
    sqsErrors.QueueNameExists,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const deleteMessageOperation = {
  name: "DeleteMessage",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.DeleteMessage",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteMessageRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteMessageRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    sqsErrors.InvalidIdFormat,
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
    sqsErrors.ReceiptHandleIsInvalid,
  ],
} as const;

const deleteMessageBatchOperation = {
  name: "DeleteMessageBatch",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.DeleteMessageBatch",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteMessageBatchRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteMessageBatchRequest,
  output: DeleteMessageBatchResult,
  errors: [
    sqsErrors.BatchEntryIdsNotDistinct,
    sqsErrors.EmptyBatchRequest,
    sqsErrors.InvalidBatchEntryId,
    sqsErrors.QueueDoesNotExist,
    sqsErrors.TooManyEntriesInBatchRequest,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const deleteQueueOperation = {
  name: "DeleteQueue",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.DeleteQueue",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteQueueRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteQueueRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const getQueueAttributesOperation = {
  name: "GetQueueAttributes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.GetQueueAttributes",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetQueueAttributesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetQueueAttributesRequest,
  output: GetQueueAttributesResult,
  errors: [
    sqsErrors.InvalidAttributeName,
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const getQueueUrlOperation = {
  name: "GetQueueUrl",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.GetQueueUrl",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetQueueUrlRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetQueueUrlRequest,
  output: GetQueueUrlResult,
  errors: [
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const listDeadLetterSourceQueuesOperation = {
  name: "ListDeadLetterSourceQueues",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.ListDeadLetterSourceQueues",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "queueUrls",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListDeadLetterSourceQueuesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListDeadLetterSourceQueuesRequest,
  output: ListDeadLetterSourceQueuesResult,
  errors: [
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const listMessageMoveTasksOperation = {
  name: "ListMessageMoveTasks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.ListMessageMoveTasks",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListMessageMoveTasksRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListMessageMoveTasksRequest,
  output: ListMessageMoveTasksResult,
  errors: [
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
    sqsErrors.ResourceNotFoundException,
  ],
} as const;

const listQueueTagsOperation = {
  name: "ListQueueTags",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.ListQueueTags",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListQueueTagsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListQueueTagsRequest,
  output: ListQueueTagsResult,
  errors: [
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const listQueuesOperation = {
  name: "ListQueues",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.ListQueues",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "QueueUrls",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListQueuesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListQueuesRequest,
  output: ListQueuesResult,
  errors: [
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const purgeQueueOperation = {
  name: "PurgeQueue",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.PurgeQueue",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PurgeQueueRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PurgeQueueRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.PurgeQueueInProgress,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const receiveMessageOperation = {
  name: "ReceiveMessage",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.ReceiveMessage",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ReceiveMessageRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ReceiveMessageRequest,
  output: ReceiveMessageResult,
  errors: [
    sqsErrors.KmsAccessDenied,
    sqsErrors.KmsDisabled,
    sqsErrors.KmsInvalidKeyUsage,
    sqsErrors.KmsInvalidState,
    sqsErrors.KmsNotFound,
    sqsErrors.KmsThrottled,
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.KmsOptInRequired,
    sqsErrors.OverLimit,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const removePermissionOperation = {
  name: "RemovePermission",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.RemovePermission",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RemovePermissionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: RemovePermissionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const sendMessageOperation = {
  name: "SendMessage",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.SendMessage",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SendMessageRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: SendMessageRequest,
  output: SendMessageResult,
  errors: [
    sqsErrors.InvalidMessageContents,
    sqsErrors.KmsAccessDenied,
    sqsErrors.KmsDisabled,
    sqsErrors.KmsInvalidKeyUsage,
    sqsErrors.KmsInvalidState,
    sqsErrors.KmsNotFound,
    sqsErrors.KmsThrottled,
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.KmsOptInRequired,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const sendMessageBatchOperation = {
  name: "SendMessageBatch",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.SendMessageBatch",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SendMessageBatchRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: SendMessageBatchRequest,
  output: SendMessageBatchResult,
  errors: [
    sqsErrors.BatchEntryIdsNotDistinct,
    sqsErrors.BatchRequestTooLong,
    sqsErrors.EmptyBatchRequest,
    sqsErrors.InvalidBatchEntryId,
    sqsErrors.KmsAccessDenied,
    sqsErrors.KmsDisabled,
    sqsErrors.KmsInvalidKeyUsage,
    sqsErrors.KmsInvalidState,
    sqsErrors.KmsNotFound,
    sqsErrors.KmsThrottled,
    sqsErrors.QueueDoesNotExist,
    sqsErrors.TooManyEntriesInBatchRequest,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.KmsOptInRequired,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const setQueueAttributesOperation = {
  name: "SetQueueAttributes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.SetQueueAttributes",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetQueueAttributesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: SetQueueAttributesRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    sqsErrors.InvalidAttributeName,
    sqsErrors.InvalidAttributeValue,
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.OverLimit,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const startMessageMoveTaskOperation = {
  name: "StartMessageMoveTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.StartMessageMoveTask",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartMessageMoveTaskRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: StartMessageMoveTaskRequest,
  output: StartMessageMoveTaskResult,
  errors: [
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
    sqsErrors.ResourceNotFoundException,
  ],
} as const;

const tagQueueOperation = {
  name: "TagQueue",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.TagQueue",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagQueueRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: TagQueueRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

const untagQueueOperation = {
  name: "UntagQueue",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonSQS.UntagQueue",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagQueueRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UntagQueueRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    sqsErrors.QueueDoesNotExist,
    sqsErrors.UnsupportedOperation,
    sqsErrors.InvalidSecurity,
    sqsErrors.RequestThrottled,
    sqsErrors.InvalidAddress,
  ],
} as const;

/** The makeSQSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSQSClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(sqsService);
  const bindOperationPages = aws.bindOperationPages(sqsService);
  return {
    /** Adds a permission to a queue for a specific principal. This allows sharing access to the queue. Success means AWS accepted the request. */
    addPermission: bindOperation(addPermissionOperation),
    /** Cancels a specified message movement task. A message movement can only be cancelled when the current status is RUNNING. Cancelling a message movement task does not revert the messages that have already been moved. It can only stop the messages that have not been moved yet. */
    cancelMessageMoveTask: bindOperation(cancelMessageMoveTaskOperation),
    /** Changes the visibility timeout of a specified message in a queue to a new value. The default visibility timeout for a message is 30 seconds. The minimum is 0 seconds. The maximum is 12 hours. For more information, see Visibility Timeout in the Amazon SQS Developer Guide. Success means AWS accepted the request. */
    changeMessageVisibility: bindOperation(changeMessageVisibilityOperation),
    /** Changes the visibility timeout of multiple messages. This is a batch version of ChangeMessageVisibility. The result of the action on each message is reported individually in the response. You can send up to 10 ChangeMessageVisibility requests with each ChangeMessageVisibilityBatch action. */
    changeMessageVisibilityBatch: bindOperation(
      changeMessageVisibilityBatchOperation,
    ),
    /** Creates a new standard or FIFO queue. You can pass one or more attributes in the request. Keep the following in mind: */
    createQueue: bindOperation(createQueueOperation),
    /** Deletes the specified message from the specified queue. To select the message to delete, use the ReceiptHandle of the message (not the MessageId which you receive when you send the message). Amazon SQS can delete a message from a queue even if a visibility timeout setting causes the message to be locked by another consumer. Amazon SQS automatically deletes messages left in a queue longer than the retention period configured for the queue. Success means AWS accepted the request. */
    deleteMessage: bindOperation(deleteMessageOperation),
    /** Deletes up to ten messages from the specified queue. This is a batch version of DeleteMessage. The result of the action on each message is reported individually in the response. */
    deleteMessageBatch: bindOperation(deleteMessageBatchOperation),
    /** Deletes the queue specified by the QueueUrl, regardless of the queue's contents. Success means AWS accepted the request. */
    deleteQueue: bindOperation(deleteQueueOperation),
    /** Gets attributes for the specified queue. */
    getQueueAttributes: bindOperation(getQueueAttributesOperation),
    /** The GetQueueUrl API returns the URL of an existing Amazon SQS queue. This is useful when you know the queue's name but need to retrieve its URL for further operations. */
    getQueueUrl: bindOperation(getQueueUrlOperation),
    /** Returns a list of your queues that have the RedrivePolicy queue attribute configured with a dead-letter queue. This call returns one page. Use listDeadLetterSourceQueuesPages to read subsequent pages. */
    listDeadLetterSourceQueues: bindOperation(
      listDeadLetterSourceQueuesOperation,
    ),
    /** Gets the most recent message movement tasks (up to 10) under a specific source queue. */
    listMessageMoveTasks: bindOperation(listMessageMoveTasksOperation),
    /** List all cost allocation tags added to the specified Amazon SQS queue. For an overview, see Tagging Your Amazon SQS Queues in the Amazon SQS Developer Guide. */
    listQueueTags: bindOperation(listQueueTagsOperation),
    /** Returns a list of your queues in the current region. The response includes a maximum of 1,000 results. If you specify a value for the optional QueueNamePrefix parameter, only queues with a name that begins with the specified value are returned. This call returns one page. Use listQueuesPages to read subsequent pages. */
    listQueues: bindOperation(listQueuesOperation),
    /** Deletes available messages in a queue (including in-flight messages) specified by the QueueURL parameter. Success means AWS accepted the request. */
    purgeQueue: bindOperation(purgeQueueOperation),
    /** Retrieves one or more messages (up to 10), from the specified queue. Using the WaitTimeSeconds parameter enables long-poll support. For more information, see Amazon SQS Long Polling in the Amazon SQS Developer Guide. */
    receiveMessage: bindOperation(receiveMessageOperation),
    /** Revokes any permissions in the queue policy that matches the specified Label parameter. Success means AWS accepted the request. */
    removePermission: bindOperation(removePermissionOperation),
    /** Delivers a message to the specified queue. */
    sendMessage: bindOperation(sendMessageOperation),
    /** You can use SendMessageBatch to send up to 10 messages to the specified queue by assigning either identical or different values to each message (or by not assigning values at all). This is a batch version of SendMessage. For a FIFO queue, multiple messages within a single batch are enqueued in the order they are sent. */
    sendMessageBatch: bindOperation(sendMessageBatchOperation),
    /** Sets the value of one or more queue attributes, like a policy. When you change a queue's attributes, the change can take up to 60 seconds for most of the attributes to propagate throughout the Amazon SQS system. Changes made to the MessageRetentionPeriod attribute can take up to 15 minutes and will impact existing messages in the queue potentially causing them to be expired and deleted if the MessageRetentionPeriod is reduced below the age of existing messages. Success means AWS accepted the request. */
    setQueueAttributes: bindOperation(setQueueAttributesOperation),
    /** Starts an asynchronous task to move messages from a specified source queue to a specified destination queue. */
    startMessageMoveTask: bindOperation(startMessageMoveTaskOperation),
    /** Add cost allocation tags to the specified Amazon SQS queue. For an overview, see Tagging Your Amazon SQS Queues in the Amazon SQS Developer Guide. Success means AWS accepted the request. */
    tagQueue: bindOperation(tagQueueOperation),
    /** Remove cost allocation tags from the specified Amazon SQS queue. For an overview, see Tagging Your Amazon SQS Queues in the Amazon SQS Developer Guide. Success means AWS accepted the request. */
    untagQueue: bindOperation(untagQueueOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeadLetterSourceQueuesPages: bindOperationPages(
      listDeadLetterSourceQueuesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueuesPages: bindOperationPages(listQueuesOperation),
  };
});
