import { awsCborPayload } from "@nomoss/aws-sdk-core/cbor-codecs";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import {
  AccessDeniedException,
  ConcurrentModificationException,
  ConflictException,
  CreateEventBusRequest,
  CreateEventBusResponse,
  CreateEventSourceRequest,
  CreateEventSourceResponse,
  CreateSubscriberRequest,
  CreateSubscriberResponse,
  DeleteEventBusRequest,
  DeleteEventBusResponse,
  DeleteEventSourceRequest,
  DeleteEventSourceResponse,
  DeleteResourcePolicyRequest,
  DeleteResourcePolicyResponse,
  DeleteSubscriberRequest,
  DeleteSubscriberResponse,
  DescribeEventBusRequest,
  DescribeEventBusResponse,
  DescribeEventSourceRequest,
  DescribeEventSourceResponse,
  DescribeSubscriberRequest,
  DescribeSubscriberResponse,
  GetResourcePolicyRequest,
  GetResourcePolicyResponse,
  IdempotentParameterMismatchException,
  InternalException,
  InvalidInputException,
  InvalidStateException,
  LimitExceededException,
  ListEventBusesRequest,
  ListEventBusesResponse,
  ListEventSourcesRequest,
  ListEventSourcesResponse,
  ListResourcePoliciesRequest,
  ListResourcePoliciesResponse,
  ListSubscribersRequest,
  ListSubscribersResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  PolicyLengthExceededException,
  PublicPolicyException,
  PutEventsRequest,
  PutEventsResponse,
  PutRawEventsRequest,
  PutRawEventsResponse,
  PutResourcePolicyRequest,
  PutResourcePolicyResponse,
  ResourceAlreadyExistsException,
  ResourceInUseException,
  ResourceNotFoundException,
  RevokeResourceRequest,
  RevokeResourceResponse,
  RotateWebhookCredentialsRequest,
  RotateWebhookCredentialsResponse,
  SchemaRegistryUnavailableException,
  TagResourceRequest,
  TagResourceResponse,
  ThrottlingException,
  UntagResourceRequest,
  UntagResourceResponse,
  UpdateEventBusRequest,
  UpdateEventBusResponse,
  UpdateEventSourceRequest,
  UpdateEventSourceResponse,
  UpdateSubscriberRequest,
  UpdateSubscriberResponse,
} from "./schemas.js";

export const eventBridgeV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.eventbridgev2#AWSEventsV2",
  version: "2025-05-15",
  protocol: "rpcv2Cbor",
  signingName: "events",
  routes: [
    {
      operations: [
        "CreateEventBus",
        "DeleteEventSource",
        "DeleteSubscriber",
        "DescribeEventSource",
        "DescribeSubscriber",
        "ListEventBuses",
        "ListTagsForResource",
        "RevokeResource",
        "RotateWebhookCredentials",
        "TagResource",
        "UntagResource",
        "UpdateEventSource",
        "UpdateSubscriber",
        "CreateEventSource",
        "CreateSubscriber",
        "DeleteEventBus",
        "DeleteResourcePolicy",
        "DescribeEventBus",
        "GetResourcePolicy",
        "ListEventSources",
        "ListResourcePolicies",
        "ListSubscribers",
        "PutEvents",
        "PutRawEvents",
        "PutResourcePolicy",
        "UpdateEventBus",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://eventsv2.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://eventsv2.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://eventsv2.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://eventsv2.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://eventsv2.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://eventsv2.{region}.amazonaws.eu",
          },
        ],
        fips: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://eventsv2-fips.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://eventsv2-fips.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://eventsv2-fips.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://eventsv2-fips.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://eventsv2-fips.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://eventsv2-fips.{region}.amazonaws.eu",
          },
        ],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://eventsv2.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://eventsv2.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://eventsv2.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://eventsv2.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://eventsv2.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://eventsv2.{region}.api.amazonwebservices.eu",
          },
        ],
        fipsDualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://eventsv2-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://eventsv2-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://eventsv2-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://eventsv2-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://eventsv2-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://eventsv2-fips.{region}.api.amazonwebservices.eu",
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
    },
  ],
};

const eventBridgeV2ErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const eventBridgeV2ErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: InvalidInputException,
};

const eventBridgeV2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const eventBridgeV2ErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: {},
  schema: ConcurrentModificationException,
};

const eventBridgeV2ErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: IdempotentParameterMismatchException,
};

const eventBridgeV2ErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: InvalidStateException,
};

const eventBridgeV2ErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: ResourceAlreadyExistsException,
};

const eventBridgeV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const eventBridgeV2ErrorInternalException = {
  name: "InternalException",
  retryable: {},
  schema: InternalException,
};

const eventBridgeV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const eventBridgeV2ErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const eventBridgeV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const eventBridgeV2ErrorSchemaRegistryUnavailableException = {
  name: "SchemaRegistryUnavailableException",
  retryable: {},
  schema: SchemaRegistryUnavailableException,
};

const eventBridgeV2ErrorPolicyLengthExceededException = {
  name: "PolicyLengthExceededException",
  retryable: null,
  schema: PolicyLengthExceededException,
};

const eventBridgeV2ErrorPublicPolicyException = {
  name: "PublicPolicyException",
  retryable: null,
  schema: PublicPolicyException,
};

const createEventBusOperation = () =>
  ({
    name: "CreateEventBus",
    method: "POST",
    path: "/service/AWSEventsV2/operation/CreateEventBus",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: { payload: awsCborPayload(CreateEventBusRequest) },
    input: CreateEventBusRequest,
    output: awsCborPayload(CreateEventBusResponse),
    errors: [
      eventBridgeV2ErrorLimitExceededException,
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorIdempotentParameterMismatchException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorResourceAlreadyExistsException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const createEventSourceOperation = () =>
  ({
    name: "CreateEventSource",
    method: "POST",
    path: "/service/AWSEventsV2/operation/CreateEventSource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: { payload: awsCborPayload(CreateEventSourceRequest) },
    input: CreateEventSourceRequest,
    output: awsCborPayload(CreateEventSourceResponse),
    errors: [
      eventBridgeV2ErrorLimitExceededException,
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorIdempotentParameterMismatchException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorResourceAlreadyExistsException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const createSubscriberOperation = () =>
  ({
    name: "CreateSubscriber",
    method: "POST",
    path: "/service/AWSEventsV2/operation/CreateSubscriber",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: { payload: awsCborPayload(CreateSubscriberRequest) },
    input: CreateSubscriberRequest,
    output: awsCborPayload(CreateSubscriberResponse),
    errors: [
      eventBridgeV2ErrorLimitExceededException,
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorIdempotentParameterMismatchException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorResourceAlreadyExistsException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const deleteEventBusOperation = () =>
  ({
    name: "DeleteEventBus",
    method: "POST",
    path: "/service/AWSEventsV2/operation/DeleteEventBus",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeleteEventBusRequest) },
    input: DeleteEventBusRequest,
    output: awsCborPayload(DeleteEventBusResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorResourceInUseException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const deleteEventSourceOperation = () =>
  ({
    name: "DeleteEventSource",
    method: "POST",
    path: "/service/AWSEventsV2/operation/DeleteEventSource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeleteEventSourceRequest) },
    input: DeleteEventSourceRequest,
    output: awsCborPayload(DeleteEventSourceResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/service/AWSEventsV2/operation/DeleteResourcePolicy",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeleteResourcePolicyRequest) },
    input: DeleteResourcePolicyRequest,
    output: awsCborPayload(DeleteResourcePolicyResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorConflictException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const deleteSubscriberOperation = () =>
  ({
    name: "DeleteSubscriber",
    method: "POST",
    path: "/service/AWSEventsV2/operation/DeleteSubscriber",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeleteSubscriberRequest) },
    input: DeleteSubscriberRequest,
    output: awsCborPayload(DeleteSubscriberResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const describeEventBusOperation = () =>
  ({
    name: "DescribeEventBus",
    method: "POST",
    path: "/service/AWSEventsV2/operation/DescribeEventBus",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DescribeEventBusRequest) },
    input: DescribeEventBusRequest,
    output: awsCborPayload(DescribeEventBusResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const describeEventSourceOperation = () =>
  ({
    name: "DescribeEventSource",
    method: "POST",
    path: "/service/AWSEventsV2/operation/DescribeEventSource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DescribeEventSourceRequest) },
    input: DescribeEventSourceRequest,
    output: awsCborPayload(DescribeEventSourceResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const describeSubscriberOperation = () =>
  ({
    name: "DescribeSubscriber",
    method: "POST",
    path: "/service/AWSEventsV2/operation/DescribeSubscriber",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DescribeSubscriberRequest) },
    input: DescribeSubscriberRequest,
    output: awsCborPayload(DescribeSubscriberResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/service/AWSEventsV2/operation/GetResourcePolicy",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetResourcePolicyRequest) },
    input: GetResourcePolicyRequest,
    output: awsCborPayload(GetResourcePolicyResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const listEventBusesOperation = () =>
  ({
    name: "ListEventBuses",
    method: "POST",
    path: "/service/AWSEventsV2/operation/ListEventBuses",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: { payload: awsCborPayload(ListEventBusesRequest) },
    input: ListEventBusesRequest,
    output: awsCborPayload(ListEventBusesResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const listEventSourcesOperation = () =>
  ({
    name: "ListEventSources",
    method: "POST",
    path: "/service/AWSEventsV2/operation/ListEventSources",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: { payload: awsCborPayload(ListEventSourcesRequest) },
    input: ListEventSourcesRequest,
    output: awsCborPayload(ListEventSourcesResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const listResourcePoliciesOperation = () =>
  ({
    name: "ListResourcePolicies",
    method: "POST",
    path: "/service/AWSEventsV2/operation/ListResourcePolicies",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: { payload: awsCborPayload(ListResourcePoliciesRequest) },
    input: ListResourcePoliciesRequest,
    output: awsCborPayload(ListResourcePoliciesResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const listSubscribersOperation = () =>
  ({
    name: "ListSubscribers",
    method: "POST",
    path: "/service/AWSEventsV2/operation/ListSubscribers",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: { payload: awsCborPayload(ListSubscribersRequest) },
    input: ListSubscribersRequest,
    output: awsCborPayload(ListSubscribersResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/service/AWSEventsV2/operation/ListTagsForResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(ListTagsForResourceRequest) },
    input: ListTagsForResourceRequest,
    output: awsCborPayload(ListTagsForResourceResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const putEventsOperation = () =>
  ({
    name: "PutEvents",
    method: "POST",
    path: "/service/AWSEventsV2/operation/PutEvents",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(PutEventsRequest) },
    input: PutEventsRequest,
    output: awsCborPayload(PutEventsResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const putRawEventsOperation = () =>
  ({
    name: "PutRawEvents",
    method: "POST",
    path: "/service/AWSEventsV2/operation/PutRawEvents",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(PutRawEventsRequest) },
    input: PutRawEventsRequest,
    output: awsCborPayload(PutRawEventsResponse),
    errors: [
      eventBridgeV2ErrorSchemaRegistryUnavailableException,
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/service/AWSEventsV2/operation/PutResourcePolicy",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(PutResourcePolicyRequest) },
    input: PutResourcePolicyRequest,
    output: awsCborPayload(PutResourcePolicyResponse),
    errors: [
      eventBridgeV2ErrorPolicyLengthExceededException,
      eventBridgeV2ErrorPublicPolicyException,
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorConflictException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const revokeResourceOperation = () =>
  ({
    name: "RevokeResource",
    method: "POST",
    path: "/service/AWSEventsV2/operation/RevokeResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(RevokeResourceRequest) },
    input: RevokeResourceRequest,
    output: awsCborPayload(RevokeResourceResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const rotateWebhookCredentialsOperation = () =>
  ({
    name: "RotateWebhookCredentials",
    method: "POST",
    path: "/service/AWSEventsV2/operation/RotateWebhookCredentials",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: { payload: awsCborPayload(RotateWebhookCredentialsRequest) },
    input: RotateWebhookCredentialsRequest,
    output: awsCborPayload(RotateWebhookCredentialsResponse),
    errors: [
      eventBridgeV2ErrorLimitExceededException,
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorIdempotentParameterMismatchException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/service/AWSEventsV2/operation/TagResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(TagResourceRequest) },
    input: TagResourceRequest,
    output: awsCborPayload(TagResourceResponse),
    errors: [
      eventBridgeV2ErrorLimitExceededException,
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/service/AWSEventsV2/operation/UntagResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(UntagResourceRequest) },
    input: UntagResourceRequest,
    output: awsCborPayload(UntagResourceResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const updateEventBusOperation = () =>
  ({
    name: "UpdateEventBus",
    method: "POST",
    path: "/service/AWSEventsV2/operation/UpdateEventBus",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(UpdateEventBusRequest) },
    input: UpdateEventBusRequest,
    output: awsCborPayload(UpdateEventBusResponse),
    errors: [
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const updateEventSourceOperation = () =>
  ({
    name: "UpdateEventSource",
    method: "POST",
    path: "/service/AWSEventsV2/operation/UpdateEventSource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(UpdateEventSourceRequest) },
    input: UpdateEventSourceRequest,
    output: awsCborPayload(UpdateEventSourceResponse),
    errors: [
      eventBridgeV2ErrorLimitExceededException,
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

const updateSubscriberOperation = () =>
  ({
    name: "UpdateSubscriber",
    method: "POST",
    path: "/service/AWSEventsV2/operation/UpdateSubscriber",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(UpdateSubscriberRequest) },
    input: UpdateSubscriberRequest,
    output: awsCborPayload(UpdateSubscriberResponse),
    errors: [
      eventBridgeV2ErrorLimitExceededException,
      eventBridgeV2ErrorInvalidInputException,
      eventBridgeV2ErrorAccessDeniedException,
      eventBridgeV2ErrorResourceNotFoundException,
      eventBridgeV2ErrorConcurrentModificationException,
      eventBridgeV2ErrorInvalidStateException,
      eventBridgeV2ErrorThrottlingException,
      eventBridgeV2ErrorInternalException,
    ],
  }) as const;

/** Creates an event bus. Provisioning is asynchronous: the bus is returned in the CREATING state and transitions to ACTIVE when ready (see the EventBusActive waiter). Retries carrying the same ClientToken are idempotent. */
export const makeCreateEventBus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(createEventBusOperation()),
  );

/** Creates an EventSource, which forwards events from an origin (an AWS service, a partner, or a third-party webhook provider) to an event bus. The event bus must be in the ACTIVE state. This operation is idempotent: retries that use the same ClientToken return the same result. */
export const makeCreateEventSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(createEventSourceOperation()),
  );

/** Creates a subscriber on an event bus, which delivers matching events to the configured target. The bus must be ACTIVE. Retries carrying the same ClientToken are idempotent. A subscriber that targets an Amazon MSK cluster provisions its connectivity asynchronously after this call returns and begins delivering when its ConnectivityState reaches ACTIVE (see the MskSubscriberActive waiter). */
export const makeCreateSubscriber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(createSubscriberOperation()),
  );

/** Deletes an event bus. Deletion is asynchronous: the bus moves to DELETING and disappears when complete (see the EventBusDeleted waiter). A bus with subscribers or event sources cannot be deleted. */
export const makeDeleteEventBus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(deleteEventBusOperation()),
  );

/** Deletes an EventSource. Forwarding from its origin stops. */
export const makeDeleteEventSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(deleteEventSourceOperation()),
  );

/** Deletes the named resource policy attached to an event bus. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(deleteResourcePolicyOperation()),
  );

/** Deletes a subscriber. Events are no longer delivered to its target. */
export const makeDeleteSubscriber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(deleteSubscriberOperation()),
  );

/** Returns the full configuration and lifecycle state of an event bus. */
export const makeDescribeEventBus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(describeEventBusOperation()),
  );

/** Returns the full configuration and lifecycle state of an EventSource. */
export const makeDescribeEventSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(describeEventSourceOperation()),
  );

/** Returns the full configuration and state of a subscriber. */
export const makeDescribeSubscriber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(describeSubscriberOperation()),
  );

/** Returns the named resource policy attached to an event bus. Fails with ResourceNotFoundException when the event bus or the named policy does not exist. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(getResourcePolicyOperation()),
  );

/** Lists the event buses visible to the caller: buses the account owns and buses shared with it through AWS RAM. Shared entries carry identity fields only (Name, EventBusArn, EventBusAccountId); owned entries carry every summary field. Set EventBusAccountId to scope the list to one owner account. This call returns one page. Use listEventBusesPages to read subsequent pages. */
export const makeListEventBuses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(listEventBusesOperation()),
  );

/** Lists EventSources as summaries. By default the list spans the EventSources the caller account owns; set EventBusArn to scope it to one bus. Use DescribeEventSource to retrieve full configuration. This call returns one page. Use listEventSourcesPages to read subsequent pages. */
export const makeListEventSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(listEventSourcesOperation()),
  );

/** Lists the resource policies attached to an event bus as summaries (policy name and revision ID). Use GetResourcePolicy to retrieve a policy document. This call returns one page. Use listResourcePoliciesPages to read subsequent pages. */
export const makeListResourcePolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(listResourcePoliciesOperation()),
  );

/** Lists subscribers as summaries. By default the list spans the subscribers the caller account owns across all buses; set EventBusArn to scope it to one bus. Use DescribeSubscriber to retrieve full configuration. This call returns one page. Use listSubscribersPages to read subsequent pages. */
export const makeListSubscribers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(listSubscribersOperation()),
  );

/** Lists the tags on an event bus, subscriber, or event source. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(listTagsForResourceOperation()),
  );

/** Publishes events to an event bus. */
export const makePutEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(putEventsOperation()),
  );

/** Publishes pre-shaped events to an event bus. */
export const makePutRawEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(putRawEventsOperation()),
  );

/** Attaches a named resource policy to an event bus — the only resource type that supports policies; other resource ARNs are rejected. Each bus holds two named policies: "default" (customer-managed, full IAM policy language including Deny) and "AWS_RAM" (written exclusively by AWS Resource Access Manager to reflect resource shares). Both policies are evaluated on cross-account authorization; an explicit Deny in either overrides an Allow in the other. Operations that omit PolicyName target "default". A "default" policy that would grant public access is rejected with PublicPolicyException and is not attached; this check is always on and cannot be disabled. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(putResourcePolicyOperation()),
  );

/** Revokes a subscriber or an EventSource. The bus owner calls this to withdraw a misbehaving resource attached to their bus. Revocation is terminal: there is no operation that clears it. A revoked resource refuses mutating operations with InvalidStateException; delete stays available for cleanup. */
export const makeRevokeResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(revokeResourceOperation()),
  );

/** Sets a new credential on a webhook EventSource. If you supply Credential, EventBridge uses that value. Otherwise, EventBridge generates one. For HTTP Basic authentication, only the password changes. The username does not change. EventBridge never returns the credential. To read a generated value, call secretsmanager:GetSecretValue on the secret that SecretArn identifies. */
export const makeRotateWebhookCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(
      rotateWebhookCredentialsOperation(),
    ),
  );

/** Adds or replaces tags on an event bus, subscriber, or event source. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(tagResourceOperation()),
  );

/** Removes tags from an event bus, subscriber, or event source. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(untagResourceOperation()),
  );

/** Updates an event bus. The update is asynchronous: the bus moves to UPDATING and returns to ACTIVE when the change is applied. Fields omitted from the request are left unchanged. */
export const makeUpdateEventBus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(updateEventBusOperation()),
  );

/** Updates an EventSource. Fields omitted from the request are left unchanged. */
export const makeUpdateEventSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(updateEventSourceOperation()),
  );

/** Updates a subscriber. Fields omitted from the request are left unchanged. Changing an Amazon MSK subscriber's connectivity can re-provision it; when it does, the subscriber resumes delivering once its ConnectivityState returns to ACTIVE (see the MskSubscriberActive waiter). */
export const makeUpdateSubscriber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eventBridgeV2Service)(updateSubscriberOperation()),
  );

/** The makeEventBridgeV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEventBridgeV2Client = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(eventBridgeV2Service);
  const bindOperationPages = aws.bindOperationPages(eventBridgeV2Service);
  const listEventBusesOperationDefinition = listEventBusesOperation();
  const listEventSourcesOperationDefinition = listEventSourcesOperation();
  const listResourcePoliciesOperationDefinition =
    listResourcePoliciesOperation();
  const listSubscribersOperationDefinition = listSubscribersOperation();
  return {
    /** Creates an event bus. Provisioning is asynchronous: the bus is returned in the CREATING state and transitions to ACTIVE when ready (see the EventBusActive waiter). Retries carrying the same ClientToken are idempotent. */
    createEventBus: bindOperation(createEventBusOperation()),
    /** Creates an EventSource, which forwards events from an origin (an AWS service, a partner, or a third-party webhook provider) to an event bus. The event bus must be in the ACTIVE state. This operation is idempotent: retries that use the same ClientToken return the same result. */
    createEventSource: bindOperation(createEventSourceOperation()),
    /** Creates a subscriber on an event bus, which delivers matching events to the configured target. The bus must be ACTIVE. Retries carrying the same ClientToken are idempotent. A subscriber that targets an Amazon MSK cluster provisions its connectivity asynchronously after this call returns and begins delivering when its ConnectivityState reaches ACTIVE (see the MskSubscriberActive waiter). */
    createSubscriber: bindOperation(createSubscriberOperation()),
    /** Deletes an event bus. Deletion is asynchronous: the bus moves to DELETING and disappears when complete (see the EventBusDeleted waiter). A bus with subscribers or event sources cannot be deleted. */
    deleteEventBus: bindOperation(deleteEventBusOperation()),
    /** Deletes an EventSource. Forwarding from its origin stops. */
    deleteEventSource: bindOperation(deleteEventSourceOperation()),
    /** Deletes the named resource policy attached to an event bus. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
    /** Deletes a subscriber. Events are no longer delivered to its target. */
    deleteSubscriber: bindOperation(deleteSubscriberOperation()),
    /** Returns the full configuration and lifecycle state of an event bus. */
    describeEventBus: bindOperation(describeEventBusOperation()),
    /** Returns the full configuration and lifecycle state of an EventSource. */
    describeEventSource: bindOperation(describeEventSourceOperation()),
    /** Returns the full configuration and state of a subscriber. */
    describeSubscriber: bindOperation(describeSubscriberOperation()),
    /** Returns the named resource policy attached to an event bus. Fails with ResourceNotFoundException when the event bus or the named policy does not exist. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation()),
    /** Lists the event buses visible to the caller: buses the account owns and buses shared with it through AWS RAM. Shared entries carry identity fields only (Name, EventBusArn, EventBusAccountId); owned entries carry every summary field. Set EventBusAccountId to scope the list to one owner account. This call returns one page. Use listEventBusesPages to read subsequent pages. */
    listEventBuses: bindOperation(listEventBusesOperationDefinition),
    /** Lists EventSources as summaries. By default the list spans the EventSources the caller account owns; set EventBusArn to scope it to one bus. Use DescribeEventSource to retrieve full configuration. This call returns one page. Use listEventSourcesPages to read subsequent pages. */
    listEventSources: bindOperation(listEventSourcesOperationDefinition),
    /** Lists the resource policies attached to an event bus as summaries (policy name and revision ID). Use GetResourcePolicy to retrieve a policy document. This call returns one page. Use listResourcePoliciesPages to read subsequent pages. */
    listResourcePolicies: bindOperation(
      listResourcePoliciesOperationDefinition,
    ),
    /** Lists subscribers as summaries. By default the list spans the subscribers the caller account owns across all buses; set EventBusArn to scope it to one bus. Use DescribeSubscriber to retrieve full configuration. This call returns one page. Use listSubscribersPages to read subsequent pages. */
    listSubscribers: bindOperation(listSubscribersOperationDefinition),
    /** Lists the tags on an event bus, subscriber, or event source. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Publishes events to an event bus. */
    putEvents: bindOperation(putEventsOperation()),
    /** Publishes pre-shaped events to an event bus. */
    putRawEvents: bindOperation(putRawEventsOperation()),
    /** Attaches a named resource policy to an event bus — the only resource type that supports policies; other resource ARNs are rejected. Each bus holds two named policies: "default" (customer-managed, full IAM policy language including Deny) and "AWS_RAM" (written exclusively by AWS Resource Access Manager to reflect resource shares). Both policies are evaluated on cross-account authorization; an explicit Deny in either overrides an Allow in the other. Operations that omit PolicyName target "default". A "default" policy that would grant public access is rejected with PublicPolicyException and is not attached; this check is always on and cannot be disabled. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Revokes a subscriber or an EventSource. The bus owner calls this to withdraw a misbehaving resource attached to their bus. Revocation is terminal: there is no operation that clears it. A revoked resource refuses mutating operations with InvalidStateException; delete stays available for cleanup. */
    revokeResource: bindOperation(revokeResourceOperation()),
    /** Sets a new credential on a webhook EventSource. If you supply Credential, EventBridge uses that value. Otherwise, EventBridge generates one. For HTTP Basic authentication, only the password changes. The username does not change. EventBridge never returns the credential. To read a generated value, call secretsmanager:GetSecretValue on the secret that SecretArn identifies. */
    rotateWebhookCredentials: bindOperation(
      rotateWebhookCredentialsOperation(),
    ),
    /** Adds or replaces tags on an event bus, subscriber, or event source. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from an event bus, subscriber, or event source. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an event bus. The update is asynchronous: the bus moves to UPDATING and returns to ACTIVE when the change is applied. Fields omitted from the request are left unchanged. */
    updateEventBus: bindOperation(updateEventBusOperation()),
    /** Updates an EventSource. Fields omitted from the request are left unchanged. */
    updateEventSource: bindOperation(updateEventSourceOperation()),
    /** Updates a subscriber. Fields omitted from the request are left unchanged. Changing an Amazon MSK subscriber's connectivity can re-provision it; when it does, the subscriber resumes delivering once its ConnectivityState returns to ACTIVE (see the MskSubscriberActive waiter). */
    updateSubscriber: bindOperation(updateSubscriberOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEventBusesPages: bindOperationPages(listEventBusesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEventSourcesPages: bindOperationPages(
      listEventSourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourcePoliciesPages: bindOperationPages(
      listResourcePoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSubscribersPages: bindOperationPages(
      listSubscribersOperationDefinition,
    ),
  };
});
