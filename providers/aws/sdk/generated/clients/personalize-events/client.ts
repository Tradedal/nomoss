import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  InvalidInputException as Schemas_InvalidInputException,
  PutActionInteractionsRequest as Schemas_PutActionInteractionsRequest,
  PutActionsRequest as Schemas_PutActionsRequest,
  PutEventsRequest as Schemas_PutEventsRequest,
  PutItemsRequest as Schemas_PutItemsRequest,
  PutUsersRequest as Schemas_PutUsersRequest,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
} from "./schemas.js";

export const personalizeEventsService: AwsServiceDefinition = {
  service: "com.amazonaws.personalizeevents#AmazonPersonalizeEvents",
  version: "2018-03-22",
  protocol: "restJson1",
  signingName: "personalize",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize-events.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize-events.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize-events.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize-events.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize-events.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize-events.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize-events-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize-events-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize-events-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize-events-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize-events-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize-events-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize-events.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize-events.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize-events.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize-events.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize-events.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize-events.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize-events-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize-events-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize-events-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize-events-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize-events-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize-events-fips.{region}.api.amazonwebservices.eu",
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

const personalizeEventsErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const personalizeEventsErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const personalizeEventsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const putActionInteractionsOperation = () =>
  ({
    name: "PutActionInteractions",
    method: "POST",
    path: "/action-interactions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutActionInteractionsRequest.mapFields(
        FxStruct_pick(["actionInteractions", "trackingId"]),
      ),
    },
    input: Schemas_PutActionInteractionsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      personalizeEventsErrorInvalidInputException,
      personalizeEventsErrorResourceInUseException,
      personalizeEventsErrorResourceNotFoundException,
    ],
  }) as const;

const putActionsOperation = () =>
  ({
    name: "PutActions",
    method: "POST",
    path: "/actions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutActionsRequest.mapFields(
        FxStruct_pick(["datasetArn", "actions"]),
      ),
    },
    input: Schemas_PutActionsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      personalizeEventsErrorInvalidInputException,
      personalizeEventsErrorResourceInUseException,
      personalizeEventsErrorResourceNotFoundException,
    ],
  }) as const;

const putEventsOperation = () =>
  ({
    name: "PutEvents",
    method: "POST",
    path: "/events",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutEventsRequest.mapFields(
        FxStruct_pick(["eventList", "sessionId", "userId", "trackingId"]),
      ),
    },
    input: Schemas_PutEventsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [personalizeEventsErrorInvalidInputException],
  }) as const;

const putItemsOperation = () =>
  ({
    name: "PutItems",
    method: "POST",
    path: "/items",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutItemsRequest.mapFields(
        FxStruct_pick(["datasetArn", "items"]),
      ),
    },
    input: Schemas_PutItemsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      personalizeEventsErrorInvalidInputException,
      personalizeEventsErrorResourceInUseException,
      personalizeEventsErrorResourceNotFoundException,
    ],
  }) as const;

const putUsersOperation = () =>
  ({
    name: "PutUsers",
    method: "POST",
    path: "/users",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutUsersRequest.mapFields(
        FxStruct_pick(["datasetArn", "users"]),
      ),
    },
    input: Schemas_PutUsersRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      personalizeEventsErrorInvalidInputException,
      personalizeEventsErrorResourceInUseException,
      personalizeEventsErrorResourceNotFoundException,
    ],
  }) as const;

/** Records action interaction event data. An action interaction event is an interaction between a user and an action. For example, a user taking an action, such a enrolling in a membership program or downloading your app. Success means AWS accepted the request. */
export const makePutActionInteractions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(personalizeEventsService)(
      putActionInteractionsOperation(),
    ),
  );

/** Adds one or more actions to an Actions dataset. For more information see Importing actions individually. Success means AWS accepted the request. */
export const makePutActions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(personalizeEventsService)(putActionsOperation()),
  );

/** Records item interaction event data. For more information see Recording item interaction events. Success means AWS accepted the request. */
export const makePutEvents = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(personalizeEventsService)(putEventsOperation()),
  );

/** Adds one or more items to an Items dataset. For more information see Importing items individually. Success means AWS accepted the request. */
export const makePutItems = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(personalizeEventsService)(putItemsOperation()),
  );

/** Adds one or more users to a Users dataset. For more information see Importing users individually. Success means AWS accepted the request. */
export const makePutUsers = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(personalizeEventsService)(putUsersOperation()),
  );

/** The makePersonalizeEventsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePersonalizeEventsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(personalizeEventsService);
    return {
      /** Records action interaction event data. An action interaction event is an interaction between a user and an action. For example, a user taking an action, such a enrolling in a membership program or downloading your app. Success means AWS accepted the request. */
      putActionInteractions: bindOperation(putActionInteractionsOperation()),
      /** Adds one or more actions to an Actions dataset. For more information see Importing actions individually. Success means AWS accepted the request. */
      putActions: bindOperation(putActionsOperation()),
      /** Records item interaction event data. For more information see Recording item interaction events. Success means AWS accepted the request. */
      putEvents: bindOperation(putEventsOperation()),
      /** Adds one or more items to an Items dataset. For more information see Importing items individually. Success means AWS accepted the request. */
      putItems: bindOperation(putItemsOperation()),
      /** Adds one or more users to a Users dataset. For more information see Importing users individually. Success means AWS accepted the request. */
      putUsers: bindOperation(putUsersOperation()),
    };
  },
);
