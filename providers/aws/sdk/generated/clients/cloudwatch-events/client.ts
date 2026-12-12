import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ActivateEventSourceRequest as Schemas_ActivateEventSourceRequest,
  CancelReplayRequest as Schemas_CancelReplayRequest,
  CancelReplayResponse as Schemas_CancelReplayResponse,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  CreateApiDestinationRequest as Schemas_CreateApiDestinationRequest,
  CreateApiDestinationResponse as Schemas_CreateApiDestinationResponse,
  CreateArchiveRequest as Schemas_CreateArchiveRequest,
  CreateArchiveResponse as Schemas_CreateArchiveResponse,
  CreateConnectionRequest as Schemas_CreateConnectionRequest,
  CreateConnectionResponse as Schemas_CreateConnectionResponse,
  CreateEventBusRequest as Schemas_CreateEventBusRequest,
  CreateEventBusResponse as Schemas_CreateEventBusResponse,
  CreatePartnerEventSourceRequest as Schemas_CreatePartnerEventSourceRequest,
  CreatePartnerEventSourceResponse as Schemas_CreatePartnerEventSourceResponse,
  DeactivateEventSourceRequest as Schemas_DeactivateEventSourceRequest,
  DeauthorizeConnectionRequest as Schemas_DeauthorizeConnectionRequest,
  DeauthorizeConnectionResponse as Schemas_DeauthorizeConnectionResponse,
  DeleteApiDestinationRequest as Schemas_DeleteApiDestinationRequest,
  DeleteArchiveRequest as Schemas_DeleteArchiveRequest,
  DeleteConnectionRequest as Schemas_DeleteConnectionRequest,
  DeleteConnectionResponse as Schemas_DeleteConnectionResponse,
  DeleteEventBusRequest as Schemas_DeleteEventBusRequest,
  DeletePartnerEventSourceRequest as Schemas_DeletePartnerEventSourceRequest,
  DeleteRuleRequest as Schemas_DeleteRuleRequest,
  DescribeApiDestinationRequest as Schemas_DescribeApiDestinationRequest,
  DescribeApiDestinationResponse as Schemas_DescribeApiDestinationResponse,
  DescribeArchiveRequest as Schemas_DescribeArchiveRequest,
  DescribeArchiveResponse as Schemas_DescribeArchiveResponse,
  DescribeConnectionRequest as Schemas_DescribeConnectionRequest,
  DescribeConnectionResponse as Schemas_DescribeConnectionResponse,
  DescribeEventBusRequest as Schemas_DescribeEventBusRequest,
  DescribeEventBusResponse as Schemas_DescribeEventBusResponse,
  DescribeEventSourceRequest as Schemas_DescribeEventSourceRequest,
  DescribeEventSourceResponse as Schemas_DescribeEventSourceResponse,
  DescribePartnerEventSourceRequest as Schemas_DescribePartnerEventSourceRequest,
  DescribePartnerEventSourceResponse as Schemas_DescribePartnerEventSourceResponse,
  DescribeReplayRequest as Schemas_DescribeReplayRequest,
  DescribeReplayResponse as Schemas_DescribeReplayResponse,
  DescribeRuleRequest as Schemas_DescribeRuleRequest,
  DescribeRuleResponse as Schemas_DescribeRuleResponse,
  DisableRuleRequest as Schemas_DisableRuleRequest,
  EnableRuleRequest as Schemas_EnableRuleRequest,
  IllegalStatusException as Schemas_IllegalStatusException,
  InternalException as Schemas_InternalException,
  InvalidEventPatternException as Schemas_InvalidEventPatternException,
  InvalidStateException as Schemas_InvalidStateException,
  LimitExceededException as Schemas_LimitExceededException,
  ListApiDestinationsRequest as Schemas_ListApiDestinationsRequest,
  ListApiDestinationsResponse as Schemas_ListApiDestinationsResponse,
  ListArchivesRequest as Schemas_ListArchivesRequest,
  ListArchivesResponse as Schemas_ListArchivesResponse,
  ListConnectionsRequest as Schemas_ListConnectionsRequest,
  ListConnectionsResponse as Schemas_ListConnectionsResponse,
  ListEventBusesRequest as Schemas_ListEventBusesRequest,
  ListEventBusesResponse as Schemas_ListEventBusesResponse,
  ListEventSourcesRequest as Schemas_ListEventSourcesRequest,
  ListEventSourcesResponse as Schemas_ListEventSourcesResponse,
  ListPartnerEventSourceAccountsRequest as Schemas_ListPartnerEventSourceAccountsRequest,
  ListPartnerEventSourceAccountsResponse as Schemas_ListPartnerEventSourceAccountsResponse,
  ListPartnerEventSourcesRequest as Schemas_ListPartnerEventSourcesRequest,
  ListPartnerEventSourcesResponse as Schemas_ListPartnerEventSourcesResponse,
  ListReplaysRequest as Schemas_ListReplaysRequest,
  ListReplaysResponse as Schemas_ListReplaysResponse,
  ListRuleNamesByTargetRequest as Schemas_ListRuleNamesByTargetRequest,
  ListRuleNamesByTargetResponse as Schemas_ListRuleNamesByTargetResponse,
  ListRulesRequest as Schemas_ListRulesRequest,
  ListRulesResponse as Schemas_ListRulesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTargetsByRuleRequest as Schemas_ListTargetsByRuleRequest,
  ListTargetsByRuleResponse as Schemas_ListTargetsByRuleResponse,
  ManagedRuleException as Schemas_ManagedRuleException,
  OperationDisabledException as Schemas_OperationDisabledException,
  PolicyLengthExceededException as Schemas_PolicyLengthExceededException,
  PutEventsRequest as Schemas_PutEventsRequest,
  PutEventsResponse as Schemas_PutEventsResponse,
  PutPartnerEventsRequest as Schemas_PutPartnerEventsRequest,
  PutPartnerEventsResponse as Schemas_PutPartnerEventsResponse,
  PutPermissionRequest as Schemas_PutPermissionRequest,
  PutRuleRequest as Schemas_PutRuleRequest,
  PutRuleResponse as Schemas_PutRuleResponse,
  PutTargetsRequest as Schemas_PutTargetsRequest,
  PutTargetsResponse as Schemas_PutTargetsResponse,
  RemovePermissionRequest as Schemas_RemovePermissionRequest,
  RemoveTargetsRequest as Schemas_RemoveTargetsRequest,
  RemoveTargetsResponse as Schemas_RemoveTargetsResponse,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartReplayRequest as Schemas_StartReplayRequest,
  StartReplayResponse as Schemas_StartReplayResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  TestEventPatternRequest as Schemas_TestEventPatternRequest,
  TestEventPatternResponse as Schemas_TestEventPatternResponse,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApiDestinationRequest as Schemas_UpdateApiDestinationRequest,
  UpdateApiDestinationResponse as Schemas_UpdateApiDestinationResponse,
  UpdateArchiveRequest as Schemas_UpdateArchiveRequest,
  UpdateArchiveResponse as Schemas_UpdateArchiveResponse,
  UpdateConnectionRequest as Schemas_UpdateConnectionRequest,
  UpdateConnectionResponse as Schemas_UpdateConnectionResponse,
} from "./schemas.js";

export const cloudWatchEventsService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudwatchevents#AWSEvents",
  version: "2015-10-07",
  protocol: "awsJson1_1",
  signingName: "events",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://events.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://events.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://events.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://events.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://events.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://events.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://events-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://events.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://events-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://events-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://events-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://events-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://events-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://events.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://events.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://events.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://events.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://events.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://events.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://events-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://events-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://events-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://events-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://events-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://events-fips.{region}.api.amazonwebservices.eu",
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

const cloudWatchEventsErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const cloudWatchEventsErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: Schemas_InvalidStateException,
};

const cloudWatchEventsErrorOperationDisabledException = {
  name: "OperationDisabledException",
  retryable: null,
  schema: Schemas_OperationDisabledException,
};

const cloudWatchEventsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const cloudWatchEventsErrorInternalException = {
  name: "InternalException",
  retryable: null,
  schema: Schemas_InternalException,
};

const cloudWatchEventsErrorIllegalStatusException = {
  name: "IllegalStatusException",
  retryable: null,
  schema: Schemas_IllegalStatusException,
};

const cloudWatchEventsErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const cloudWatchEventsErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const cloudWatchEventsErrorInvalidEventPatternException = {
  name: "InvalidEventPatternException",
  retryable: null,
  schema: Schemas_InvalidEventPatternException,
};

const cloudWatchEventsErrorManagedRuleException = {
  name: "ManagedRuleException",
  retryable: null,
  schema: Schemas_ManagedRuleException,
};

const cloudWatchEventsErrorPolicyLengthExceededException = {
  name: "PolicyLengthExceededException",
  retryable: null,
  schema: Schemas_PolicyLengthExceededException,
};

const activateEventSourceOperation = () =>
  ({
    name: "ActivateEventSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ActivateEventSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ActivateEventSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ActivateEventSourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorInvalidStateException,
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const cancelReplayOperation = () =>
  ({
    name: "CancelReplay",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.CancelReplay",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CancelReplayRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CancelReplayRequest,
    output: Schemas_CancelReplayResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorIllegalStatusException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const createApiDestinationOperation = () =>
  ({
    name: "CreateApiDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.CreateApiDestination",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateApiDestinationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateApiDestinationRequest,
    output: Schemas_CreateApiDestinationResponse,
    errors: [
      cloudWatchEventsErrorLimitExceededException,
      cloudWatchEventsErrorResourceAlreadyExistsException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const createArchiveOperation = () =>
  ({
    name: "CreateArchive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.CreateArchive",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateArchiveRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateArchiveRequest,
    output: Schemas_CreateArchiveResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorInvalidEventPatternException,
      cloudWatchEventsErrorLimitExceededException,
      cloudWatchEventsErrorResourceAlreadyExistsException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const createConnectionOperation = () =>
  ({
    name: "CreateConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.CreateConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateConnectionRequest,
    output: Schemas_CreateConnectionResponse,
    errors: [
      cloudWatchEventsErrorLimitExceededException,
      cloudWatchEventsErrorResourceAlreadyExistsException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const createEventBusOperation = () =>
  ({
    name: "CreateEventBus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.CreateEventBus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateEventBusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEventBusRequest,
    output: Schemas_CreateEventBusResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorInvalidStateException,
      cloudWatchEventsErrorLimitExceededException,
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorResourceAlreadyExistsException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const createPartnerEventSourceOperation = () =>
  ({
    name: "CreatePartnerEventSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.CreatePartnerEventSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePartnerEventSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePartnerEventSourceRequest,
    output: Schemas_CreatePartnerEventSourceResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorLimitExceededException,
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorResourceAlreadyExistsException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const deactivateEventSourceOperation = () =>
  ({
    name: "DeactivateEventSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DeactivateEventSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeactivateEventSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeactivateEventSourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorInvalidStateException,
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const deauthorizeConnectionOperation = () =>
  ({
    name: "DeauthorizeConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DeauthorizeConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeauthorizeConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeauthorizeConnectionRequest,
    output: Schemas_DeauthorizeConnectionResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const deleteApiDestinationOperation = () =>
  ({
    name: "DeleteApiDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DeleteApiDestination",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteApiDestinationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteApiDestinationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const deleteArchiveOperation = () =>
  ({
    name: "DeleteArchive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DeleteArchive",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteArchiveRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteArchiveRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DeleteConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteConnectionRequest,
    output: Schemas_DeleteConnectionResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const deleteEventBusOperation = () =>
  ({
    name: "DeleteEventBus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DeleteEventBus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEventBusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEventBusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const deletePartnerEventSourceOperation = () =>
  ({
    name: "DeletePartnerEventSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DeletePartnerEventSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePartnerEventSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePartnerEventSourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const deleteRuleOperation = () =>
  ({
    name: "DeleteRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DeleteRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorManagedRuleException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const describeApiDestinationOperation = () =>
  ({
    name: "DescribeApiDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DescribeApiDestination",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeApiDestinationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApiDestinationRequest,
    output: Schemas_DescribeApiDestinationResponse,
    errors: [
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const describeArchiveOperation = () =>
  ({
    name: "DescribeArchive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DescribeArchive",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeArchiveRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeArchiveRequest,
    output: Schemas_DescribeArchiveResponse,
    errors: [
      cloudWatchEventsErrorResourceAlreadyExistsException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const describeConnectionOperation = () =>
  ({
    name: "DescribeConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DescribeConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeConnectionRequest,
    output: Schemas_DescribeConnectionResponse,
    errors: [
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const describeEventBusOperation = () =>
  ({
    name: "DescribeEventBus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DescribeEventBus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEventBusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventBusRequest,
    output: Schemas_DescribeEventBusResponse,
    errors: [
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const describeEventSourceOperation = () =>
  ({
    name: "DescribeEventSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DescribeEventSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEventSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventSourceRequest,
    output: Schemas_DescribeEventSourceResponse,
    errors: [
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const describePartnerEventSourceOperation = () =>
  ({
    name: "DescribePartnerEventSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DescribePartnerEventSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribePartnerEventSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePartnerEventSourceRequest,
    output: Schemas_DescribePartnerEventSourceResponse,
    errors: [
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const describeReplayOperation = () =>
  ({
    name: "DescribeReplay",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DescribeReplay",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeReplayRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReplayRequest,
    output: Schemas_DescribeReplayResponse,
    errors: [
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const describeRuleOperation = () =>
  ({
    name: "DescribeRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DescribeRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRuleRequest,
    output: Schemas_DescribeRuleResponse,
    errors: [
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const disableRuleOperation = () =>
  ({
    name: "DisableRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.DisableRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisableRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisableRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorManagedRuleException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const enableRuleOperation = () =>
  ({
    name: "EnableRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.EnableRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EnableRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EnableRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorManagedRuleException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const listApiDestinationsOperation = () =>
  ({
    name: "ListApiDestinations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListApiDestinations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListApiDestinationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListApiDestinationsRequest,
    output: Schemas_ListApiDestinationsResponse,
    errors: [cloudWatchEventsErrorInternalException],
  }) as const;

const listArchivesOperation = () =>
  ({
    name: "ListArchives",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListArchives",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListArchivesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListArchivesRequest,
    output: Schemas_ListArchivesResponse,
    errors: [
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const listConnectionsOperation = () =>
  ({
    name: "ListConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListConnections",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListConnectionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListConnectionsRequest,
    output: Schemas_ListConnectionsResponse,
    errors: [cloudWatchEventsErrorInternalException],
  }) as const;

const listEventBusesOperation = () =>
  ({
    name: "ListEventBuses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListEventBuses",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListEventBusesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEventBusesRequest,
    output: Schemas_ListEventBusesResponse,
    errors: [cloudWatchEventsErrorInternalException],
  }) as const;

const listEventSourcesOperation = () =>
  ({
    name: "ListEventSources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListEventSources",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListEventSourcesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEventSourcesRequest,
    output: Schemas_ListEventSourcesResponse,
    errors: [
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const listPartnerEventSourceAccountsOperation = () =>
  ({
    name: "ListPartnerEventSourceAccounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListPartnerEventSourceAccounts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListPartnerEventSourceAccountsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPartnerEventSourceAccountsRequest,
    output: Schemas_ListPartnerEventSourceAccountsResponse,
    errors: [
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const listPartnerEventSourcesOperation = () =>
  ({
    name: "ListPartnerEventSources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListPartnerEventSources",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListPartnerEventSourcesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPartnerEventSourcesRequest,
    output: Schemas_ListPartnerEventSourcesResponse,
    errors: [
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const listReplaysOperation = () =>
  ({
    name: "ListReplays",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListReplays",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListReplaysRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListReplaysRequest,
    output: Schemas_ListReplaysResponse,
    errors: [cloudWatchEventsErrorInternalException],
  }) as const;

const listRuleNamesByTargetOperation = () =>
  ({
    name: "ListRuleNamesByTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListRuleNamesByTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListRuleNamesByTargetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRuleNamesByTargetRequest,
    output: Schemas_ListRuleNamesByTargetResponse,
    errors: [
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const listRulesOperation = () =>
  ({
    name: "ListRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListRules",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListRulesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRulesRequest,
    output: Schemas_ListRulesResponse,
    errors: [
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListTagsForResource",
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
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const listTargetsByRuleOperation = () =>
  ({
    name: "ListTargetsByRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.ListTargetsByRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTargetsByRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTargetsByRuleRequest,
    output: Schemas_ListTargetsByRuleResponse,
    errors: [
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const putEventsOperation = () =>
  ({
    name: "PutEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.PutEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutEventsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutEventsRequest,
    output: Schemas_PutEventsResponse,
    errors: [cloudWatchEventsErrorInternalException],
  }) as const;

const putPartnerEventsOperation = () =>
  ({
    name: "PutPartnerEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.PutPartnerEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutPartnerEventsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutPartnerEventsRequest,
    output: Schemas_PutPartnerEventsResponse,
    errors: [
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const putPermissionOperation = () =>
  ({
    name: "PutPermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.PutPermission",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutPermissionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutPermissionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorPolicyLengthExceededException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const putRuleOperation = () =>
  ({
    name: "PutRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.PutRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutRuleRequest,
    output: Schemas_PutRuleResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorInvalidEventPatternException,
      cloudWatchEventsErrorLimitExceededException,
      cloudWatchEventsErrorManagedRuleException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const putTargetsOperation = () =>
  ({
    name: "PutTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.PutTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutTargetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutTargetsRequest,
    output: Schemas_PutTargetsResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorLimitExceededException,
      cloudWatchEventsErrorManagedRuleException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const removePermissionOperation = () =>
  ({
    name: "RemovePermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.RemovePermission",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemovePermissionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemovePermissionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorOperationDisabledException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const removeTargetsOperation = () =>
  ({
    name: "RemoveTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.RemoveTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemoveTargetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemoveTargetsRequest,
    output: Schemas_RemoveTargetsResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorManagedRuleException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const startReplayOperation = () =>
  ({
    name: "StartReplay",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.StartReplay",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartReplayRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartReplayRequest,
    output: Schemas_StartReplayResponse,
    errors: [
      cloudWatchEventsErrorInvalidEventPatternException,
      cloudWatchEventsErrorLimitExceededException,
      cloudWatchEventsErrorResourceAlreadyExistsException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.TagResource",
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
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorManagedRuleException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const testEventPatternOperation = () =>
  ({
    name: "TestEventPattern",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.TestEventPattern",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TestEventPatternRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TestEventPatternRequest,
    output: Schemas_TestEventPatternResponse,
    errors: [
      cloudWatchEventsErrorInvalidEventPatternException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.UntagResource",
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
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorManagedRuleException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const updateApiDestinationOperation = () =>
  ({
    name: "UpdateApiDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.UpdateApiDestination",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateApiDestinationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateApiDestinationRequest,
    output: Schemas_UpdateApiDestinationResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorLimitExceededException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const updateArchiveOperation = () =>
  ({
    name: "UpdateArchive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.UpdateArchive",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateArchiveRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateArchiveRequest,
    output: Schemas_UpdateArchiveResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorInvalidEventPatternException,
      cloudWatchEventsErrorLimitExceededException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

const updateConnectionOperation = () =>
  ({
    name: "UpdateConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEvents.UpdateConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateConnectionRequest,
    output: Schemas_UpdateConnectionResponse,
    errors: [
      cloudWatchEventsErrorConcurrentModificationException,
      cloudWatchEventsErrorLimitExceededException,
      cloudWatchEventsErrorResourceNotFoundException,
      cloudWatchEventsErrorInternalException,
    ],
  }) as const;

/** Activates a partner event source that has been deactivated. Once activated, your matching event bus will start receiving events from the event source. Success means AWS accepted the request. */
export const makeActivateEventSource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(activateEventSourceOperation()),
  );

/** Cancels the specified replay. */
export const makeCancelReplay = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(cancelReplayOperation()),
  );

/** Creates an API destination, which is an HTTP invocation endpoint configured as a target for events. */
export const makeCreateApiDestination = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(createApiDestinationOperation()),
  );

/** Creates an archive of events with the specified settings. When you create an archive, incoming events might not immediately start being sent to the archive. Allow a short period of time for changes to take effect. If you do not specify a pattern to filter events sent to the archive, all events are sent to the archive except replayed events. Replayed events are not sent to an archive. */
export const makeCreateArchive = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(createArchiveOperation()),
  );

/** Creates a connection. A connection defines the authorization type and credentials to use for authorization with an API destination HTTP endpoint. */
export const makeCreateConnection = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(createConnectionOperation()),
  );

/** Creates a new event bus within your account. This can be a custom event bus which you can use to receive events from your custom applications and services, or it can be a partner event bus which can be matched to a partner event source. */
export const makeCreateEventBus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(createEventBusOperation()),
  );

/** Called by an SaaS partner to create a partner event source. This operation is not used by Amazon Web Services customers. */
export const makeCreatePartnerEventSource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(
      createPartnerEventSourceOperation(),
    ),
  );

/** You can use this operation to temporarily stop receiving events from the specified partner event source. The matching event bus is not deleted. Success means AWS accepted the request. */
export const makeDeactivateEventSource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(
      deactivateEventSourceOperation(),
    ),
  );

/** Removes all authorization parameters from the connection. This lets you remove the secret from the connection so you can reuse it without having to create a new connection. */
export const makeDeauthorizeConnection = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(
      deauthorizeConnectionOperation(),
    ),
  );

/** Deletes the specified API destination. Success means AWS accepted the request. */
export const makeDeleteApiDestination = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(deleteApiDestinationOperation()),
  );

/** Deletes the specified archive. Success means AWS accepted the request. */
export const makeDeleteArchive = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(deleteArchiveOperation()),
  );

/** Deletes a connection. */
export const makeDeleteConnection = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(deleteConnectionOperation()),
  );

/** Deletes the specified custom event bus or partner event bus. All rules associated with this event bus need to be deleted. You can't delete your account's default event bus. Success means AWS accepted the request. */
export const makeDeleteEventBus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(deleteEventBusOperation()),
  );

/** This operation is used by SaaS partners to delete a partner event source. This operation is not used by Amazon Web Services customers. Success means AWS accepted the request. */
export const makeDeletePartnerEventSource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(
      deletePartnerEventSourceOperation(),
    ),
  );

/** Deletes the specified rule. Success means AWS accepted the request. */
export const makeDeleteRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(deleteRuleOperation()),
  );

/** Retrieves details about an API destination. */
export const makeDescribeApiDestination = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(
      describeApiDestinationOperation(),
    ),
  );

/** Retrieves details about an archive. */
export const makeDescribeArchive = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(describeArchiveOperation()),
  );

/** Retrieves details about a connection. */
export const makeDescribeConnection = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(describeConnectionOperation()),
  );

/** Displays details about an event bus in your account. This can include the external Amazon Web Services accounts that are permitted to write events to your default event bus, and the associated policy. For custom event buses and partner event buses, it displays the name, ARN, policy, state, and creation time. */
export const makeDescribeEventBus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(describeEventBusOperation()),
  );

/** This operation lists details about a partner event source that is shared with your account. */
export const makeDescribeEventSource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(describeEventSourceOperation()),
  );

/** An SaaS partner can use this operation to list details about a partner event source that they have created. Amazon Web Services customers do not use this operation. Instead, Amazon Web Services customers can use DescribeEventSource to see details about a partner event source that is shared with them. */
export const makeDescribePartnerEventSource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(
      describePartnerEventSourceOperation(),
    ),
  );

/** Retrieves details about a replay. Use DescribeReplay to determine the progress of a running replay. A replay processes events to replay based on the time in the event, and replays them using 1 minute intervals. If you use StartReplay and specify an EventStartTime and an EventEndTime that covers a 20 minute time range, the events are replayed from the first minute of that 20 minute range first. Then the events from the second minute are replayed. You can use DescribeReplay to determine the progress of a replay. The value returned for EventLastReplayedTime indicates the time within the specified time range associated with the last event replayed. */
export const makeDescribeReplay = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(describeReplayOperation()),
  );

/** Describes the specified rule. */
export const makeDescribeRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(describeRuleOperation()),
  );

/** Disables the specified rule. A disabled rule won't match any events, and won't self-trigger if it has a schedule expression. Success means AWS accepted the request. */
export const makeDisableRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(disableRuleOperation()),
  );

/** Enables the specified rule. If the rule does not exist, the operation fails. Success means AWS accepted the request. */
export const makeEnableRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(enableRuleOperation()),
  );

/** Retrieves a list of API destination in the account in the current Region. */
export const makeListApiDestinations = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(listApiDestinationsOperation()),
  );

/** Lists your archives. You can either list all the archives or you can provide a prefix to match to the archive names. Filter parameters are exclusive. */
export const makeListArchives = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(listArchivesOperation()),
  );

/** Retrieves a list of connections from the account. */
export const makeListConnections = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(listConnectionsOperation()),
  );

/** Lists all the event buses in your account, including the default event bus, custom event buses, and partner event buses. */
export const makeListEventBuses = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(listEventBusesOperation()),
  );

/** You can use this to see all the partner event sources that have been shared with your Amazon Web Services account. For more information about partner event sources, see CreateEventBus. */
export const makeListEventSources = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(listEventSourcesOperation()),
  );

/** An SaaS partner can use this operation to display the Amazon Web Services account ID that a particular partner event source name is associated with. This operation is not used by Amazon Web Services customers. */
export const makeListPartnerEventSourceAccounts = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(
      listPartnerEventSourceAccountsOperation(),
    ),
  );

/** An SaaS partner can use this operation to list all the partner event source names that they have created. This operation is not used by Amazon Web Services customers. */
export const makeListPartnerEventSources = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(
      listPartnerEventSourcesOperation(),
    ),
  );

/** Lists your replays. You can either list all the replays or you can provide a prefix to match to the replay names. Filter parameters are exclusive. */
export const makeListReplays = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(listReplaysOperation()),
  );

/** Lists the rules for the specified target. You can see which of the rules in Amazon EventBridge can invoke a specific target in your account. */
export const makeListRuleNamesByTarget = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(
      listRuleNamesByTargetOperation(),
    ),
  );

/** Lists your Amazon EventBridge rules. You can either list all the rules or you can provide a prefix to match to the rule names. */
export const makeListRules = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(listRulesOperation()),
  );

/** Displays the tags associated with an EventBridge resource. In EventBridge, rules and event buses can be tagged. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(listTagsForResourceOperation()),
  );

/** Lists the targets assigned to the specified rule. */
export const makeListTargetsByRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(listTargetsByRuleOperation()),
  );

/** Sends custom events to Amazon EventBridge so that they can be matched to rules. */
export const makePutEvents = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(putEventsOperation()),
  );

/** This is used by SaaS partners to write events to a customer's partner event bus. Amazon Web Services customers do not use this operation. */
export const makePutPartnerEvents = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(putPartnerEventsOperation()),
  );

/** Running PutPermission permits the specified Amazon Web Services account or Amazon Web Services organization to put events to the specified event bus. Amazon EventBridge (CloudWatch Events) rules in your account are triggered by these events arriving to an event bus in your account. Success means AWS accepted the request. */
export const makePutPermission = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(putPermissionOperation()),
  );

/** Creates or updates the specified rule. Rules are enabled by default, or based on value of the state. You can disable a rule using DisableRule. */
export const makePutRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(putRuleOperation()),
  );

/** Adds the specified targets to the specified rule, or updates the targets if they are already associated with the rule. */
export const makePutTargets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(putTargetsOperation()),
  );

/** Revokes the permission of another Amazon Web Services account to be able to put events to the specified event bus. Specify the account to revoke by the StatementId value that you associated with the account when you granted it permission with PutPermission. You can find the StatementId by using DescribeEventBus. Success means AWS accepted the request. */
export const makeRemovePermission = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(removePermissionOperation()),
  );

/** Removes the specified targets from the specified rule. When the rule is triggered, those targets are no longer be invoked. */
export const makeRemoveTargets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(removeTargetsOperation()),
  );

/** Starts the specified replay. Events are not necessarily replayed in the exact same order that they were added to the archive. A replay processes events to replay based on the time in the event, and replays them using 1 minute intervals. If you specify an EventStartTime and an EventEndTime that covers a 20 minute time range, the events are replayed from the first minute of that 20 minute range first. Then the events from the second minute are replayed. You can use DescribeReplay to determine the progress of a replay. The value returned for EventLastReplayedTime indicates the time within the specified time range associated with the last event replayed. */
export const makeStartReplay = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(startReplayOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified EventBridge resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In EventBridge, rules and event buses can be tagged. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(tagResourceOperation()),
  );

/** Tests whether the specified event pattern matches the provided event. */
export const makeTestEventPattern = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(testEventPatternOperation()),
  );

/** Removes one or more tags from the specified EventBridge resource. In Amazon EventBridge (CloudWatch Events), rules and event buses can be tagged. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(untagResourceOperation()),
  );

/** Updates an API destination. */
export const makeUpdateApiDestination = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(updateApiDestinationOperation()),
  );

/** Updates the specified archive. */
export const makeUpdateArchive = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(updateArchiveOperation()),
  );

/** Updates settings for a connection. */
export const makeUpdateConnection = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudWatchEventsService)(updateConnectionOperation()),
  );

/** The makeCloudWatchEventsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudWatchEventsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudWatchEventsService);
    return {
      /** Activates a partner event source that has been deactivated. Once activated, your matching event bus will start receiving events from the event source. Success means AWS accepted the request. */
      activateEventSource: bindOperation(activateEventSourceOperation()),
      /** Cancels the specified replay. */
      cancelReplay: bindOperation(cancelReplayOperation()),
      /** Creates an API destination, which is an HTTP invocation endpoint configured as a target for events. */
      createApiDestination: bindOperation(createApiDestinationOperation()),
      /** Creates an archive of events with the specified settings. When you create an archive, incoming events might not immediately start being sent to the archive. Allow a short period of time for changes to take effect. If you do not specify a pattern to filter events sent to the archive, all events are sent to the archive except replayed events. Replayed events are not sent to an archive. */
      createArchive: bindOperation(createArchiveOperation()),
      /** Creates a connection. A connection defines the authorization type and credentials to use for authorization with an API destination HTTP endpoint. */
      createConnection: bindOperation(createConnectionOperation()),
      /** Creates a new event bus within your account. This can be a custom event bus which you can use to receive events from your custom applications and services, or it can be a partner event bus which can be matched to a partner event source. */
      createEventBus: bindOperation(createEventBusOperation()),
      /** Called by an SaaS partner to create a partner event source. This operation is not used by Amazon Web Services customers. */
      createPartnerEventSource: bindOperation(
        createPartnerEventSourceOperation(),
      ),
      /** You can use this operation to temporarily stop receiving events from the specified partner event source. The matching event bus is not deleted. Success means AWS accepted the request. */
      deactivateEventSource: bindOperation(deactivateEventSourceOperation()),
      /** Removes all authorization parameters from the connection. This lets you remove the secret from the connection so you can reuse it without having to create a new connection. */
      deauthorizeConnection: bindOperation(deauthorizeConnectionOperation()),
      /** Deletes the specified API destination. Success means AWS accepted the request. */
      deleteApiDestination: bindOperation(deleteApiDestinationOperation()),
      /** Deletes the specified archive. Success means AWS accepted the request. */
      deleteArchive: bindOperation(deleteArchiveOperation()),
      /** Deletes a connection. */
      deleteConnection: bindOperation(deleteConnectionOperation()),
      /** Deletes the specified custom event bus or partner event bus. All rules associated with this event bus need to be deleted. You can't delete your account's default event bus. Success means AWS accepted the request. */
      deleteEventBus: bindOperation(deleteEventBusOperation()),
      /** This operation is used by SaaS partners to delete a partner event source. This operation is not used by Amazon Web Services customers. Success means AWS accepted the request. */
      deletePartnerEventSource: bindOperation(
        deletePartnerEventSourceOperation(),
      ),
      /** Deletes the specified rule. Success means AWS accepted the request. */
      deleteRule: bindOperation(deleteRuleOperation()),
      /** Retrieves details about an API destination. */
      describeApiDestination: bindOperation(describeApiDestinationOperation()),
      /** Retrieves details about an archive. */
      describeArchive: bindOperation(describeArchiveOperation()),
      /** Retrieves details about a connection. */
      describeConnection: bindOperation(describeConnectionOperation()),
      /** Displays details about an event bus in your account. This can include the external Amazon Web Services accounts that are permitted to write events to your default event bus, and the associated policy. For custom event buses and partner event buses, it displays the name, ARN, policy, state, and creation time. */
      describeEventBus: bindOperation(describeEventBusOperation()),
      /** This operation lists details about a partner event source that is shared with your account. */
      describeEventSource: bindOperation(describeEventSourceOperation()),
      /** An SaaS partner can use this operation to list details about a partner event source that they have created. Amazon Web Services customers do not use this operation. Instead, Amazon Web Services customers can use DescribeEventSource to see details about a partner event source that is shared with them. */
      describePartnerEventSource: bindOperation(
        describePartnerEventSourceOperation(),
      ),
      /** Retrieves details about a replay. Use DescribeReplay to determine the progress of a running replay. A replay processes events to replay based on the time in the event, and replays them using 1 minute intervals. If you use StartReplay and specify an EventStartTime and an EventEndTime that covers a 20 minute time range, the events are replayed from the first minute of that 20 minute range first. Then the events from the second minute are replayed. You can use DescribeReplay to determine the progress of a replay. The value returned for EventLastReplayedTime indicates the time within the specified time range associated with the last event replayed. */
      describeReplay: bindOperation(describeReplayOperation()),
      /** Describes the specified rule. */
      describeRule: bindOperation(describeRuleOperation()),
      /** Disables the specified rule. A disabled rule won't match any events, and won't self-trigger if it has a schedule expression. Success means AWS accepted the request. */
      disableRule: bindOperation(disableRuleOperation()),
      /** Enables the specified rule. If the rule does not exist, the operation fails. Success means AWS accepted the request. */
      enableRule: bindOperation(enableRuleOperation()),
      /** Retrieves a list of API destination in the account in the current Region. */
      listApiDestinations: bindOperation(listApiDestinationsOperation()),
      /** Lists your archives. You can either list all the archives or you can provide a prefix to match to the archive names. Filter parameters are exclusive. */
      listArchives: bindOperation(listArchivesOperation()),
      /** Retrieves a list of connections from the account. */
      listConnections: bindOperation(listConnectionsOperation()),
      /** Lists all the event buses in your account, including the default event bus, custom event buses, and partner event buses. */
      listEventBuses: bindOperation(listEventBusesOperation()),
      /** You can use this to see all the partner event sources that have been shared with your Amazon Web Services account. For more information about partner event sources, see CreateEventBus. */
      listEventSources: bindOperation(listEventSourcesOperation()),
      /** An SaaS partner can use this operation to display the Amazon Web Services account ID that a particular partner event source name is associated with. This operation is not used by Amazon Web Services customers. */
      listPartnerEventSourceAccounts: bindOperation(
        listPartnerEventSourceAccountsOperation(),
      ),
      /** An SaaS partner can use this operation to list all the partner event source names that they have created. This operation is not used by Amazon Web Services customers. */
      listPartnerEventSources: bindOperation(
        listPartnerEventSourcesOperation(),
      ),
      /** Lists your replays. You can either list all the replays or you can provide a prefix to match to the replay names. Filter parameters are exclusive. */
      listReplays: bindOperation(listReplaysOperation()),
      /** Lists the rules for the specified target. You can see which of the rules in Amazon EventBridge can invoke a specific target in your account. */
      listRuleNamesByTarget: bindOperation(listRuleNamesByTargetOperation()),
      /** Lists your Amazon EventBridge rules. You can either list all the rules or you can provide a prefix to match to the rule names. */
      listRules: bindOperation(listRulesOperation()),
      /** Displays the tags associated with an EventBridge resource. In EventBridge, rules and event buses can be tagged. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the targets assigned to the specified rule. */
      listTargetsByRule: bindOperation(listTargetsByRuleOperation()),
      /** Sends custom events to Amazon EventBridge so that they can be matched to rules. */
      putEvents: bindOperation(putEventsOperation()),
      /** This is used by SaaS partners to write events to a customer's partner event bus. Amazon Web Services customers do not use this operation. */
      putPartnerEvents: bindOperation(putPartnerEventsOperation()),
      /** Running PutPermission permits the specified Amazon Web Services account or Amazon Web Services organization to put events to the specified event bus. Amazon EventBridge (CloudWatch Events) rules in your account are triggered by these events arriving to an event bus in your account. Success means AWS accepted the request. */
      putPermission: bindOperation(putPermissionOperation()),
      /** Creates or updates the specified rule. Rules are enabled by default, or based on value of the state. You can disable a rule using DisableRule. */
      putRule: bindOperation(putRuleOperation()),
      /** Adds the specified targets to the specified rule, or updates the targets if they are already associated with the rule. */
      putTargets: bindOperation(putTargetsOperation()),
      /** Revokes the permission of another Amazon Web Services account to be able to put events to the specified event bus. Specify the account to revoke by the StatementId value that you associated with the account when you granted it permission with PutPermission. You can find the StatementId by using DescribeEventBus. Success means AWS accepted the request. */
      removePermission: bindOperation(removePermissionOperation()),
      /** Removes the specified targets from the specified rule. When the rule is triggered, those targets are no longer be invoked. */
      removeTargets: bindOperation(removeTargetsOperation()),
      /** Starts the specified replay. Events are not necessarily replayed in the exact same order that they were added to the archive. A replay processes events to replay based on the time in the event, and replays them using 1 minute intervals. If you specify an EventStartTime and an EventEndTime that covers a 20 minute time range, the events are replayed from the first minute of that 20 minute range first. Then the events from the second minute are replayed. You can use DescribeReplay to determine the progress of a replay. The value returned for EventLastReplayedTime indicates the time within the specified time range associated with the last event replayed. */
      startReplay: bindOperation(startReplayOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified EventBridge resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In EventBridge, rules and event buses can be tagged. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Tests whether the specified event pattern matches the provided event. */
      testEventPattern: bindOperation(testEventPatternOperation()),
      /** Removes one or more tags from the specified EventBridge resource. In Amazon EventBridge (CloudWatch Events), rules and event buses can be tagged. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an API destination. */
      updateApiDestination: bindOperation(updateApiDestinationOperation()),
      /** Updates the specified archive. */
      updateArchive: bindOperation(updateArchiveOperation()),
      /** Updates settings for a connection. */
      updateConnection: bindOperation(updateConnectionOperation()),
    };
  },
);
