import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schemas from "./schemas.js";

export const eventBridgeService: AwsServiceDefinition = {
  service: "com.amazonaws.eventbridge#AWSEvents",
  version: "2015-10-07",
  protocol: "awsJson1_1",
  signingName: "events",
  routes: [
    {
      operations: [
        "ActivateEventSource",
        "CancelReplay",
        "CreateApiDestination",
        "CreateArchive",
        "CreateConnection",
        "CreateEndpoint",
        "CreateEventBus",
        "CreatePartnerEventSource",
        "DeactivateEventSource",
        "DeauthorizeConnection",
        "DeleteApiDestination",
        "DeleteArchive",
        "DeleteConnection",
        "DeleteEndpoint",
        "DeleteEventBus",
        "DeletePartnerEventSource",
        "DeleteRule",
        "DescribeApiDestination",
        "DescribeArchive",
        "DescribeConnection",
        "DescribeEndpoint",
        "DescribeEventBus",
        "DescribeEventSource",
        "DescribePartnerEventSource",
        "DescribeReplay",
        "DescribeRule",
        "DisableRule",
        "EnableRule",
        "ListApiDestinations",
        "ListArchives",
        "ListConnections",
        "ListEndpoints",
        "ListEventBuses",
        "ListEventSources",
        "ListPartnerEventSourceAccounts",
        "ListPartnerEventSources",
        "ListReplays",
        "ListRuleNamesByTarget",
        "ListRules",
        "ListTagsForResource",
        "ListTargetsByRule",
        "PutPartnerEvents",
        "PutPermission",
        "PutRule",
        "PutTargets",
        "RemovePermission",
        "RemoveTargets",
        "StartReplay",
        "TagResource",
        "TestEventPattern",
        "UntagResource",
        "UpdateApiDestination",
        "UpdateArchive",
        "UpdateConnection",
        "UpdateEndpoint",
        "UpdateEventBus",
        "PutEvents",
      ],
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
            locations: ["aws"],
            url: "https://events-fips.{region}.api.aws",
          },
          {
            locations: ["aws-us-gov"],
            url: "https://events.{region}.api.aws",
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
    },
  ],
};

const eventBridgeErrors = {
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    retryable: null,
    schema: Schemas.ConcurrentModificationException,
  },
  InvalidStateException: {
    name: "InvalidStateException",
    retryable: null,
    schema: Schemas.InvalidStateException,
  },
  OperationDisabledException: {
    name: "OperationDisabledException",
    retryable: null,
    schema: Schemas.OperationDisabledException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    retryable: null,
    schema: Schemas.ResourceNotFoundException,
  },
  InternalException: {
    name: "InternalException",
    retryable: null,
    schema: Schemas.InternalException,
  },
  IllegalStatusException: {
    name: "IllegalStatusException",
    retryable: null,
    schema: Schemas.IllegalStatusException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    retryable: null,
    schema: Schemas.LimitExceededException,
  },
  ResourceAlreadyExistsException: {
    name: "ResourceAlreadyExistsException",
    retryable: null,
    schema: Schemas.ResourceAlreadyExistsException,
  },
  InvalidEventPatternException: {
    name: "InvalidEventPatternException",
    retryable: null,
    schema: Schemas.InvalidEventPatternException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    retryable: null,
    schema: Schemas.AccessDeniedException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    retryable: null,
    schema: Schemas.ThrottlingException,
  },
  ManagedRuleException: {
    name: "ManagedRuleException",
    retryable: null,
    schema: Schemas.ManagedRuleException,
  },
  PolicyLengthExceededException: {
    name: "PolicyLengthExceededException",
    retryable: null,
    schema: Schemas.PolicyLengthExceededException,
  },
};

const activateEventSourceOperation = {
  name: "ActivateEventSource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ActivateEventSource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ActivateEventSourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ActivateEventSourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.InvalidStateException,
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const cancelReplayOperation = {
  name: "CancelReplay",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.CancelReplay",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CancelReplayRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CancelReplayRequest,
  output: Schemas.CancelReplayResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.IllegalStatusException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const createApiDestinationOperation = {
  name: "CreateApiDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.CreateApiDestination",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CreateApiDestinationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CreateApiDestinationRequest,
  output: Schemas.CreateApiDestinationResponse,
  errors: [
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.ResourceAlreadyExistsException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const createArchiveOperation = {
  name: "CreateArchive",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.CreateArchive",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CreateArchiveRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CreateArchiveRequest,
  output: Schemas.CreateArchiveResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.InvalidEventPatternException,
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.ResourceAlreadyExistsException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const createConnectionOperation = {
  name: "CreateConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.CreateConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CreateConnectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CreateConnectionRequest,
  output: Schemas.CreateConnectionResponse,
  errors: [
    eventBridgeErrors.AccessDeniedException,
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.ResourceAlreadyExistsException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.ThrottlingException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const createEndpointOperation = {
  name: "CreateEndpoint",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.CreateEndpoint",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CreateEndpointRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CreateEndpointRequest,
  output: Schemas.CreateEndpointResponse,
  errors: [
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.ResourceAlreadyExistsException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const createEventBusOperation = {
  name: "CreateEventBus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.CreateEventBus",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CreateEventBusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CreateEventBusRequest,
  output: Schemas.CreateEventBusResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.InvalidStateException,
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.ResourceAlreadyExistsException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const createPartnerEventSourceOperation = {
  name: "CreatePartnerEventSource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.CreatePartnerEventSource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CreatePartnerEventSourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CreatePartnerEventSourceRequest,
  output: Schemas.CreatePartnerEventSourceResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.ResourceAlreadyExistsException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const deactivateEventSourceOperation = {
  name: "DeactivateEventSource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DeactivateEventSource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeactivateEventSourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeactivateEventSourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.InvalidStateException,
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const deauthorizeConnectionOperation = {
  name: "DeauthorizeConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DeauthorizeConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeauthorizeConnectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeauthorizeConnectionRequest,
  output: Schemas.DeauthorizeConnectionResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const deleteApiDestinationOperation = {
  name: "DeleteApiDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DeleteApiDestination",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeleteApiDestinationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeleteApiDestinationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const deleteArchiveOperation = {
  name: "DeleteArchive",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DeleteArchive",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeleteArchiveRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeleteArchiveRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const deleteConnectionOperation = {
  name: "DeleteConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DeleteConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeleteConnectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeleteConnectionRequest,
  output: Schemas.DeleteConnectionResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const deleteEndpointOperation = {
  name: "DeleteEndpoint",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DeleteEndpoint",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeleteEndpointRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeleteEndpointRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const deleteEventBusOperation = {
  name: "DeleteEventBus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DeleteEventBus",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeleteEventBusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeleteEventBusRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const deletePartnerEventSourceOperation = {
  name: "DeletePartnerEventSource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DeletePartnerEventSource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeletePartnerEventSourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeletePartnerEventSourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const deleteRuleOperation = {
  name: "DeleteRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DeleteRule",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeleteRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeleteRuleRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ManagedRuleException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const describeApiDestinationOperation = {
  name: "DescribeApiDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DescribeApiDestination",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DescribeApiDestinationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DescribeApiDestinationRequest,
  output: Schemas.DescribeApiDestinationResponse,
  errors: [
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const describeArchiveOperation = {
  name: "DescribeArchive",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DescribeArchive",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DescribeArchiveRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DescribeArchiveRequest,
  output: Schemas.DescribeArchiveResponse,
  errors: [
    eventBridgeErrors.ResourceAlreadyExistsException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const describeConnectionOperation = {
  name: "DescribeConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DescribeConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DescribeConnectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DescribeConnectionRequest,
  output: Schemas.DescribeConnectionResponse,
  errors: [
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const describeEndpointOperation = {
  name: "DescribeEndpoint",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DescribeEndpoint",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DescribeEndpointRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DescribeEndpointRequest,
  output: Schemas.DescribeEndpointResponse,
  errors: [
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const describeEventBusOperation = {
  name: "DescribeEventBus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DescribeEventBus",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DescribeEventBusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DescribeEventBusRequest,
  output: Schemas.DescribeEventBusResponse,
  errors: [
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const describeEventSourceOperation = {
  name: "DescribeEventSource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DescribeEventSource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DescribeEventSourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DescribeEventSourceRequest,
  output: Schemas.DescribeEventSourceResponse,
  errors: [
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const describePartnerEventSourceOperation = {
  name: "DescribePartnerEventSource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DescribePartnerEventSource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DescribePartnerEventSourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DescribePartnerEventSourceRequest,
  output: Schemas.DescribePartnerEventSourceResponse,
  errors: [
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const describeReplayOperation = {
  name: "DescribeReplay",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DescribeReplay",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DescribeReplayRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DescribeReplayRequest,
  output: Schemas.DescribeReplayResponse,
  errors: [
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const describeRuleOperation = {
  name: "DescribeRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DescribeRule",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DescribeRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DescribeRuleRequest,
  output: Schemas.DescribeRuleResponse,
  errors: [
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const disableRuleOperation = {
  name: "DisableRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.DisableRule",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DisableRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DisableRuleRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ManagedRuleException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const enableRuleOperation = {
  name: "EnableRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.EnableRule",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.EnableRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.EnableRuleRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ManagedRuleException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const listApiDestinationsOperation = {
  name: "ListApiDestinations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListApiDestinations",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListApiDestinationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListApiDestinationsRequest,
  output: Schemas.ListApiDestinationsResponse,
  errors: [eventBridgeErrors.InternalException],
} as const;

const listArchivesOperation = {
  name: "ListArchives",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListArchives",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListArchivesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListArchivesRequest,
  output: Schemas.ListArchivesResponse,
  errors: [
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const listConnectionsOperation = {
  name: "ListConnections",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListConnections",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListConnectionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListConnectionsRequest,
  output: Schemas.ListConnectionsResponse,
  errors: [eventBridgeErrors.InternalException],
} as const;

const listEndpointsOperation = {
  name: "ListEndpoints",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListEndpoints",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListEndpointsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListEndpointsRequest,
  output: Schemas.ListEndpointsResponse,
  errors: [eventBridgeErrors.InternalException],
} as const;

const listEventBusesOperation = {
  name: "ListEventBuses",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListEventBuses",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListEventBusesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListEventBusesRequest,
  output: Schemas.ListEventBusesResponse,
  errors: [eventBridgeErrors.InternalException],
} as const;

const listEventSourcesOperation = {
  name: "ListEventSources",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListEventSources",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListEventSourcesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListEventSourcesRequest,
  output: Schemas.ListEventSourcesResponse,
  errors: [
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const listPartnerEventSourceAccountsOperation = {
  name: "ListPartnerEventSourceAccounts",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListPartnerEventSourceAccounts",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListPartnerEventSourceAccountsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListPartnerEventSourceAccountsRequest,
  output: Schemas.ListPartnerEventSourceAccountsResponse,
  errors: [
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const listPartnerEventSourcesOperation = {
  name: "ListPartnerEventSources",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListPartnerEventSources",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListPartnerEventSourcesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListPartnerEventSourcesRequest,
  output: Schemas.ListPartnerEventSourcesResponse,
  errors: [
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const listReplaysOperation = {
  name: "ListReplays",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListReplays",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListReplaysRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListReplaysRequest,
  output: Schemas.ListReplaysResponse,
  errors: [eventBridgeErrors.InternalException],
} as const;

const listRuleNamesByTargetOperation = {
  name: "ListRuleNamesByTarget",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListRuleNamesByTarget",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListRuleNamesByTargetRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListRuleNamesByTargetRequest,
  output: Schemas.ListRuleNamesByTargetResponse,
  errors: [
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const listRulesOperation = {
  name: "ListRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListRules",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListRulesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListRulesRequest,
  output: Schemas.ListRulesResponse,
  errors: [
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListTagsForResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListTagsForResourceRequest,
  output: Schemas.ListTagsForResourceResponse,
  errors: [
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const listTargetsByRuleOperation = {
  name: "ListTargetsByRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.ListTargetsByRule",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListTargetsByRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListTargetsByRuleRequest,
  output: Schemas.ListTargetsByRuleResponse,
  errors: [
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const putEventsOperation = {
  name: "PutEvents",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.PutEvents",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.PutEventsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.PutEventsRequest,
  output: Schemas.PutEventsResponse,
  errors: [eventBridgeErrors.InternalException],
} as const;

const putPartnerEventsOperation = {
  name: "PutPartnerEvents",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.PutPartnerEvents",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.PutPartnerEventsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.PutPartnerEventsRequest,
  output: Schemas.PutPartnerEventsResponse,
  errors: [
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const putPermissionOperation = {
  name: "PutPermission",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.PutPermission",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.PutPermissionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.PutPermissionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.PolicyLengthExceededException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const putRuleOperation = {
  name: "PutRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.PutRule",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.PutRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.PutRuleRequest,
  output: Schemas.PutRuleResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.InvalidEventPatternException,
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.ManagedRuleException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const putTargetsOperation = {
  name: "PutTargets",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.PutTargets",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.PutTargetsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.PutTargetsRequest,
  output: Schemas.PutTargetsResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.ManagedRuleException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const removePermissionOperation = {
  name: "RemovePermission",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.RemovePermission",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.RemovePermissionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.RemovePermissionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const removeTargetsOperation = {
  name: "RemoveTargets",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.RemoveTargets",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.RemoveTargetsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.RemoveTargetsRequest,
  output: Schemas.RemoveTargetsResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ManagedRuleException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const startReplayOperation = {
  name: "StartReplay",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.StartReplay",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.StartReplayRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.StartReplayRequest,
  output: Schemas.StartReplayResponse,
  errors: [
    eventBridgeErrors.InvalidEventPatternException,
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.ResourceAlreadyExistsException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.TagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.TagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ManagedRuleException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const testEventPatternOperation = {
  name: "TestEventPattern",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.TestEventPattern",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.TestEventPatternRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.TestEventPatternRequest,
  output: Schemas.TestEventPatternResponse,
  errors: [
    eventBridgeErrors.InvalidEventPatternException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ManagedRuleException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const updateApiDestinationOperation = {
  name: "UpdateApiDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.UpdateApiDestination",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.UpdateApiDestinationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.UpdateApiDestinationRequest,
  output: Schemas.UpdateApiDestinationResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const updateArchiveOperation = {
  name: "UpdateArchive",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.UpdateArchive",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.UpdateArchiveRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.UpdateArchiveRequest,
  output: Schemas.UpdateArchiveResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.InvalidEventPatternException,
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const updateConnectionOperation = {
  name: "UpdateConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.UpdateConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.UpdateConnectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.UpdateConnectionRequest,
  output: Schemas.UpdateConnectionResponse,
  errors: [
    eventBridgeErrors.AccessDeniedException,
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.LimitExceededException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.ThrottlingException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const updateEndpointOperation = {
  name: "UpdateEndpoint",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.UpdateEndpoint",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.UpdateEndpointRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.UpdateEndpointRequest,
  output: Schemas.UpdateEndpointResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

const updateEventBusOperation = {
  name: "UpdateEventBus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSEvents.UpdateEventBus",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.UpdateEventBusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.UpdateEventBusRequest,
  output: Schemas.UpdateEventBusResponse,
  errors: [
    eventBridgeErrors.ConcurrentModificationException,
    eventBridgeErrors.OperationDisabledException,
    eventBridgeErrors.ResourceNotFoundException,
    eventBridgeErrors.InternalException,
  ],
} as const;

/** The makeEventBridgeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEventBridgeClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(eventBridgeService);
  return {
    /** Activates a partner event source that has been deactivated. Once activated, your matching event bus will start receiving events from the event source. Success means AWS accepted the request. */
    activateEventSource: bindOperation(activateEventSourceOperation),
    /** Cancels the specified replay. */
    cancelReplay: bindOperation(cancelReplayOperation),
    /** Creates an API destination, which is an HTTP invocation endpoint configured as a target for events. */
    createApiDestination: bindOperation(createApiDestinationOperation),
    /** Creates an archive of events with the specified settings. When you create an archive, incoming events might not immediately start being sent to the archive. Allow a short period of time for changes to take effect. If you do not specify a pattern to filter events sent to the archive, all events are sent to the archive except replayed events. Replayed events are not sent to an archive. */
    createArchive: bindOperation(createArchiveOperation),
    /** Creates a connection. A connection defines the authorization type and credentials to use for authorization with an API destination HTTP endpoint. */
    createConnection: bindOperation(createConnectionOperation),
    /** Creates a global endpoint. Global endpoints improve your application's availability by making it regional-fault tolerant. To do this, you define a primary and secondary Region with event buses in each Region. You also create a Amazon Route 53 health check that will tell EventBridge to route events to the secondary Region when an "unhealthy" state is encountered and events will be routed back to the primary Region when the health check reports a "healthy" state. */
    createEndpoint: bindOperation(createEndpointOperation),
    /** Creates a new event bus within your account. This can be a custom event bus which you can use to receive events from your custom applications and services, or it can be a partner event bus which can be matched to a partner event source. */
    createEventBus: bindOperation(createEventBusOperation),
    /** Called by an SaaS partner to create a partner event source. This operation is not used by Amazon Web Services customers. */
    createPartnerEventSource: bindOperation(createPartnerEventSourceOperation),
    /** You can use this operation to temporarily stop receiving events from the specified partner event source. The matching event bus is not deleted. Success means AWS accepted the request. */
    deactivateEventSource: bindOperation(deactivateEventSourceOperation),
    /** Removes all authorization parameters from the connection. This lets you remove the secret from the connection so you can reuse it without having to create a new connection. */
    deauthorizeConnection: bindOperation(deauthorizeConnectionOperation),
    /** Deletes the specified API destination. Success means AWS accepted the request. */
    deleteApiDestination: bindOperation(deleteApiDestinationOperation),
    /** Deletes the specified archive. Success means AWS accepted the request. */
    deleteArchive: bindOperation(deleteArchiveOperation),
    /** Deletes a connection. */
    deleteConnection: bindOperation(deleteConnectionOperation),
    /** Delete an existing global endpoint. For more information about global endpoints, see Making applications Regional-fault tolerant with global endpoints and event replication in the Amazon EventBridge User Guide . Success means AWS accepted the request. */
    deleteEndpoint: bindOperation(deleteEndpointOperation),
    /** Deletes the specified custom event bus or partner event bus. All rules associated with this event bus need to be deleted. You can't delete your account's default event bus. Success means AWS accepted the request. */
    deleteEventBus: bindOperation(deleteEventBusOperation),
    /** This operation is used by SaaS partners to delete a partner event source. This operation is not used by Amazon Web Services customers. Success means AWS accepted the request. */
    deletePartnerEventSource: bindOperation(deletePartnerEventSourceOperation),
    /** Deletes the specified rule. Success means AWS accepted the request. */
    deleteRule: bindOperation(deleteRuleOperation),
    /** Retrieves details about an API destination. */
    describeApiDestination: bindOperation(describeApiDestinationOperation),
    /** Retrieves details about an archive. */
    describeArchive: bindOperation(describeArchiveOperation),
    /** Retrieves details about a connection. */
    describeConnection: bindOperation(describeConnectionOperation),
    /** Get the information about an existing global endpoint. For more information about global endpoints, see Making applications Regional-fault tolerant with global endpoints and event replication in the Amazon EventBridge User Guide . */
    describeEndpoint: bindOperation(describeEndpointOperation),
    /** Displays details about an event bus in your account. This can include the external Amazon Web Services accounts that are permitted to write events to your default event bus, and the associated policy. For custom event buses and partner event buses, it displays the name, ARN, policy, state, and creation time. */
    describeEventBus: bindOperation(describeEventBusOperation),
    /** This operation lists details about a partner event source that is shared with your account. */
    describeEventSource: bindOperation(describeEventSourceOperation),
    /** An SaaS partner can use this operation to list details about a partner event source that they have created. Amazon Web Services customers do not use this operation. Instead, Amazon Web Services customers can use DescribeEventSource to see details about a partner event source that is shared with them. */
    describePartnerEventSource: bindOperation(
      describePartnerEventSourceOperation,
    ),
    /** Retrieves details about a replay. Use DescribeReplay to determine the progress of a running replay. A replay processes events to replay based on the time in the event, and replays them using 1 minute intervals. If you use StartReplay and specify an EventStartTime and an EventEndTime that covers a 20 minute time range, the events are replayed from the first minute of that 20 minute range first. Then the events from the second minute are replayed. You can use DescribeReplay to determine the progress of a replay. The value returned for EventLastReplayedTime indicates the time within the specified time range associated with the last event replayed. */
    describeReplay: bindOperation(describeReplayOperation),
    /** Describes the specified rule. */
    describeRule: bindOperation(describeRuleOperation),
    /** Disables the specified rule. A disabled rule won't match any events, and won't self-trigger if it has a schedule expression. Success means AWS accepted the request. */
    disableRule: bindOperation(disableRuleOperation),
    /** Enables the specified rule. If the rule does not exist, the operation fails. Success means AWS accepted the request. */
    enableRule: bindOperation(enableRuleOperation),
    /** Retrieves a list of API destination in the account in the current Region. */
    listApiDestinations: bindOperation(listApiDestinationsOperation),
    /** Lists your archives. You can either list all the archives or you can provide a prefix to match to the archive names. Filter parameters are exclusive. */
    listArchives: bindOperation(listArchivesOperation),
    /** Retrieves a list of connections from the account. */
    listConnections: bindOperation(listConnectionsOperation),
    /** List the global endpoints associated with this account. For more information about global endpoints, see Making applications Regional-fault tolerant with global endpoints and event replication in the Amazon EventBridge User Guide . */
    listEndpoints: bindOperation(listEndpointsOperation),
    /** Lists all the event buses in your account, including the default event bus, custom event buses, and partner event buses. */
    listEventBuses: bindOperation(listEventBusesOperation),
    /** You can use this to see all the partner event sources that have been shared with your Amazon Web Services account. For more information about partner event sources, see CreateEventBus. */
    listEventSources: bindOperation(listEventSourcesOperation),
    /** An SaaS partner can use this operation to display the Amazon Web Services account ID that a particular partner event source name is associated with. This operation is not used by Amazon Web Services customers. */
    listPartnerEventSourceAccounts: bindOperation(
      listPartnerEventSourceAccountsOperation,
    ),
    /** An SaaS partner can use this operation to list all the partner event source names that they have created. This operation is not used by Amazon Web Services customers. */
    listPartnerEventSources: bindOperation(listPartnerEventSourcesOperation),
    /** Lists your replays. You can either list all the replays or you can provide a prefix to match to the replay names. Filter parameters are exclusive. */
    listReplays: bindOperation(listReplaysOperation),
    /** Lists the rules for the specified target. You can see which of the rules in Amazon EventBridge can invoke a specific target in your account. */
    listRuleNamesByTarget: bindOperation(listRuleNamesByTargetOperation),
    /** Lists your Amazon EventBridge rules. You can either list all the rules or you can provide a prefix to match to the rule names. */
    listRules: bindOperation(listRulesOperation),
    /** Displays the tags associated with an EventBridge resource. In EventBridge, rules and event buses can be tagged. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Lists the targets assigned to the specified rule. */
    listTargetsByRule: bindOperation(listTargetsByRuleOperation),
    /** Sends custom events to Amazon EventBridge so that they can be matched to rules. */
    putEvents: bindOperation(putEventsOperation),
    /** This is used by SaaS partners to write events to a customer's partner event bus. Amazon Web Services customers do not use this operation. */
    putPartnerEvents: bindOperation(putPartnerEventsOperation),
    /** Running PutPermission permits the specified Amazon Web Services account or Amazon Web Services organization to put events to the specified event bus. Amazon EventBridge rules in your account are triggered by these events arriving to an event bus in your account. Success means AWS accepted the request. */
    putPermission: bindOperation(putPermissionOperation),
    /** Creates or updates the specified rule. Rules are enabled by default, or based on value of the state. You can disable a rule using DisableRule. */
    putRule: bindOperation(putRuleOperation),
    /** Adds the specified targets to the specified rule, or updates the targets if they are already associated with the rule. */
    putTargets: bindOperation(putTargetsOperation),
    /** Revokes the permission of another Amazon Web Services account to be able to put events to the specified event bus. Specify the account to revoke by the StatementId value that you associated with the account when you granted it permission with PutPermission. You can find the StatementId by using DescribeEventBus. Success means AWS accepted the request. */
    removePermission: bindOperation(removePermissionOperation),
    /** Removes the specified targets from the specified rule. When the rule is triggered, those targets are no longer be invoked. */
    removeTargets: bindOperation(removeTargetsOperation),
    /** Starts the specified replay. Events are not necessarily replayed in the exact same order that they were added to the archive. A replay processes events to replay based on the time in the event, and replays them using 1 minute intervals. If you specify an EventStartTime and an EventEndTime that covers a 20 minute time range, the events are replayed from the first minute of that 20 minute range first. Then the events from the second minute are replayed. You can use DescribeReplay to determine the progress of a replay. The value returned for EventLastReplayedTime indicates the time within the specified time range associated with the last event replayed. */
    startReplay: bindOperation(startReplayOperation),
    /** Assigns one or more tags (key-value pairs) to the specified EventBridge resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In EventBridge, rules and event buses can be tagged. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Tests whether the specified event pattern matches the provided event. */
    testEventPattern: bindOperation(testEventPatternOperation),
    /** Removes one or more tags from the specified EventBridge resource. In Amazon EventBridge, rules and event buses can be tagged. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates an API destination. */
    updateApiDestination: bindOperation(updateApiDestinationOperation),
    /** Updates the specified archive. */
    updateArchive: bindOperation(updateArchiveOperation),
    /** Updates settings for a connection. */
    updateConnection: bindOperation(updateConnectionOperation),
    /** Update an existing endpoint. For more information about global endpoints, see Making applications Regional-fault tolerant with global endpoints and event replication in the Amazon EventBridge User Guide . */
    updateEndpoint: bindOperation(updateEndpointOperation),
    /** Updates the specified event bus. */
    updateEventBus: bindOperation(updateEventBusOperation),
  };
});
