import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AlreadyExistsException as Schemas_AlreadyExistsException,
  BadRequestException as Schemas_BadRequestException,
  CreateConfigurationSetEventDestinationRequest as Schemas_CreateConfigurationSetEventDestinationRequest,
  CreateConfigurationSetRequest as Schemas_CreateConfigurationSetRequest,
  DeleteConfigurationSetEventDestinationRequest as Schemas_DeleteConfigurationSetEventDestinationRequest,
  DeleteConfigurationSetRequest as Schemas_DeleteConfigurationSetRequest,
  GetConfigurationSetEventDestinationsRequest as Schemas_GetConfigurationSetEventDestinationsRequest,
  GetConfigurationSetEventDestinationsResponseContent as Schemas_GetConfigurationSetEventDestinationsResponseContent,
  InternalServiceErrorException as Schemas_InternalServiceErrorException,
  LimitExceededException as Schemas_LimitExceededException,
  ListConfigurationSetsRequest as Schemas_ListConfigurationSetsRequest,
  ListConfigurationSetsResponseContent as Schemas_ListConfigurationSetsResponseContent,
  NotFoundException as Schemas_NotFoundException,
  SendVoiceMessageRequest as Schemas_SendVoiceMessageRequest,
  SendVoiceMessageResponseContent as Schemas_SendVoiceMessageResponseContent,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UpdateConfigurationSetEventDestinationRequest as Schemas_UpdateConfigurationSetEventDestinationRequest,
} from "./schemas.js";

export const pinpointSmsVoiceService: AwsServiceDefinition = {
  service: "com.amazonaws.pinpointsmsvoice#PinpointSMSVoice",
  version: "2018-09-05",
  protocol: "restJson1",
  signingName: "sms-voice",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sms-voice.pinpoint.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sms-voice.pinpoint.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sms-voice.pinpoint.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sms-voice.pinpoint.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sms-voice.pinpoint.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sms-voice.pinpoint.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sms-voice.pinpoint-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sms-voice.pinpoint-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sms-voice.pinpoint-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sms-voice.pinpoint-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sms-voice.pinpoint-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sms-voice.pinpoint-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sms-voice.pinpoint.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sms-voice.pinpoint.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sms-voice.pinpoint.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sms-voice.pinpoint.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sms-voice.pinpoint.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sms-voice.pinpoint.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sms-voice.pinpoint-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sms-voice.pinpoint-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sms-voice.pinpoint-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sms-voice.pinpoint-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sms-voice.pinpoint-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sms-voice.pinpoint-fips.{region}.api.amazonwebservices.eu",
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

const pinpointSmsVoiceErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  retryable: null,
  schema: Schemas_AlreadyExistsException,
};

const pinpointSmsVoiceErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const pinpointSmsVoiceErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: Schemas_InternalServiceErrorException,
};

const pinpointSmsVoiceErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const pinpointSmsVoiceErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const pinpointSmsVoiceErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const createConfigurationSetOperation = () =>
  ({
    name: "CreateConfigurationSet",
    method: "POST",
    path: "/v1/sms-voice/configuration-sets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConfigurationSetRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
    },
    input: Schemas_CreateConfigurationSetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointSmsVoiceErrorAlreadyExistsException,
      pinpointSmsVoiceErrorBadRequestException,
      pinpointSmsVoiceErrorInternalServiceErrorException,
      pinpointSmsVoiceErrorLimitExceededException,
      pinpointSmsVoiceErrorTooManyRequestsException,
    ],
  }) as const;

const createConfigurationSetEventDestinationOperation = () =>
  ({
    name: "CreateConfigurationSetEventDestination",
    method: "POST",
    path: "/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateConfigurationSetEventDestinationRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
      payload: Schemas_CreateConfigurationSetEventDestinationRequest.mapFields(
        FxStruct_pick(["EventDestinationName", "EventDestination"]),
      ),
    },
    input: Schemas_CreateConfigurationSetEventDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointSmsVoiceErrorAlreadyExistsException,
      pinpointSmsVoiceErrorBadRequestException,
      pinpointSmsVoiceErrorInternalServiceErrorException,
      pinpointSmsVoiceErrorLimitExceededException,
      pinpointSmsVoiceErrorNotFoundException,
      pinpointSmsVoiceErrorTooManyRequestsException,
    ],
  }) as const;

const deleteConfigurationSetOperation = () =>
  ({
    name: "DeleteConfigurationSet",
    method: "DELETE",
    path: "/v1/sms-voice/configuration-sets/:ConfigurationSetName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConfigurationSetRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
    },
    input: Schemas_DeleteConfigurationSetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointSmsVoiceErrorBadRequestException,
      pinpointSmsVoiceErrorInternalServiceErrorException,
      pinpointSmsVoiceErrorNotFoundException,
      pinpointSmsVoiceErrorTooManyRequestsException,
    ],
  }) as const;

const deleteConfigurationSetEventDestinationOperation = () =>
  ({
    name: "DeleteConfigurationSetEventDestination",
    method: "DELETE",
    path: "/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConfigurationSetEventDestinationRequest.mapFields(
        FxStruct_pick(["EventDestinationName", "ConfigurationSetName"]),
      ),
    },
    input: Schemas_DeleteConfigurationSetEventDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointSmsVoiceErrorBadRequestException,
      pinpointSmsVoiceErrorInternalServiceErrorException,
      pinpointSmsVoiceErrorNotFoundException,
      pinpointSmsVoiceErrorTooManyRequestsException,
    ],
  }) as const;

const getConfigurationSetEventDestinationsOperation = () =>
  ({
    name: "GetConfigurationSetEventDestinations",
    method: "GET",
    path: "/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfigurationSetEventDestinationsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
    },
    input: Schemas_GetConfigurationSetEventDestinationsRequest,
    output: Schemas_GetConfigurationSetEventDestinationsResponseContent,
    errors: [
      pinpointSmsVoiceErrorBadRequestException,
      pinpointSmsVoiceErrorInternalServiceErrorException,
      pinpointSmsVoiceErrorNotFoundException,
      pinpointSmsVoiceErrorTooManyRequestsException,
    ],
  }) as const;

const listConfigurationSetsOperation = () =>
  ({
    name: "ListConfigurationSets",
    method: "GET",
    path: "/v1/sms-voice/configuration-sets",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConfigurationSetsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ),
    },
    input: Schemas_ListConfigurationSetsRequest,
    output: Schemas_ListConfigurationSetsResponseContent,
    errors: [
      pinpointSmsVoiceErrorBadRequestException,
      pinpointSmsVoiceErrorInternalServiceErrorException,
      pinpointSmsVoiceErrorTooManyRequestsException,
    ],
  }) as const;

const sendVoiceMessageOperation = () =>
  ({
    name: "SendVoiceMessage",
    method: "POST",
    path: "/v1/sms-voice/voice/message",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SendVoiceMessageRequest.mapFields(
        FxStruct_pick([
          "Content",
          "OriginationPhoneNumber",
          "ConfigurationSetName",
          "DestinationPhoneNumber",
          "CallerId",
        ]),
      ),
    },
    input: Schemas_SendVoiceMessageRequest,
    output: Schemas_SendVoiceMessageResponseContent,
    errors: [
      pinpointSmsVoiceErrorBadRequestException,
      pinpointSmsVoiceErrorInternalServiceErrorException,
      pinpointSmsVoiceErrorTooManyRequestsException,
    ],
  }) as const;

const updateConfigurationSetEventDestinationOperation = () =>
  ({
    name: "UpdateConfigurationSetEventDestination",
    method: "PUT",
    path: "/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConfigurationSetEventDestinationRequest.mapFields(
        FxStruct_pick(["EventDestinationName", "ConfigurationSetName"]),
      ),
      payload: Schemas_UpdateConfigurationSetEventDestinationRequest.mapFields(
        FxStruct_pick(["EventDestination"]),
      ),
    },
    input: Schemas_UpdateConfigurationSetEventDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointSmsVoiceErrorBadRequestException,
      pinpointSmsVoiceErrorInternalServiceErrorException,
      pinpointSmsVoiceErrorNotFoundException,
      pinpointSmsVoiceErrorTooManyRequestsException,
    ],
  }) as const;

/** Create a new configuration set. After you create the configuration set, you can add one or more event destinations to it. Success means AWS accepted the request. */
export const makeCreateConfigurationSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceService)(
      createConfigurationSetOperation(),
    ),
  );

/** Create a new event destination in a configuration set. Success means AWS accepted the request. */
export const makeCreateConfigurationSetEventDestination = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceService)(
      createConfigurationSetEventDestinationOperation(),
    ),
  );

/** Deletes an existing configuration set. Success means AWS accepted the request. */
export const makeDeleteConfigurationSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceService)(
      deleteConfigurationSetOperation(),
    ),
  );

/** Deletes an event destination in a configuration set. Success means AWS accepted the request. */
export const makeDeleteConfigurationSetEventDestination = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceService)(
      deleteConfigurationSetEventDestinationOperation(),
    ),
  );

/** Obtain information about an event destination, including the types of events it reports, the Amazon Resource Name (ARN) of the destination, and the name of the event destination. */
export const makeGetConfigurationSetEventDestinations = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceService)(
      getConfigurationSetEventDestinationsOperation(),
    ),
  );

/** List all of the configuration sets associated with your Amazon Pinpoint account in the current region. */
export const makeListConfigurationSets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceService)(
      listConfigurationSetsOperation(),
    ),
  );

/** Create a new voice message and send it to a recipient's phone number. */
export const makeSendVoiceMessage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceService)(sendVoiceMessageOperation()),
  );

/** Update an event destination in a configuration set. An event destination is a location that you publish information about your voice calls to. For example, you can log an event to an Amazon CloudWatch destination when a call fails. Success means AWS accepted the request. */
export const makeUpdateConfigurationSetEventDestination = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceService)(
      updateConfigurationSetEventDestinationOperation(),
    ),
  );

/** The makePinpointSMSVoiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePinpointSMSVoiceClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(pinpointSmsVoiceService);
    return {
      /** Create a new configuration set. After you create the configuration set, you can add one or more event destinations to it. Success means AWS accepted the request. */
      createConfigurationSet: bindOperation(createConfigurationSetOperation()),
      /** Create a new event destination in a configuration set. Success means AWS accepted the request. */
      createConfigurationSetEventDestination: bindOperation(
        createConfigurationSetEventDestinationOperation(),
      ),
      /** Deletes an existing configuration set. Success means AWS accepted the request. */
      deleteConfigurationSet: bindOperation(deleteConfigurationSetOperation()),
      /** Deletes an event destination in a configuration set. Success means AWS accepted the request. */
      deleteConfigurationSetEventDestination: bindOperation(
        deleteConfigurationSetEventDestinationOperation(),
      ),
      /** Obtain information about an event destination, including the types of events it reports, the Amazon Resource Name (ARN) of the destination, and the name of the event destination. */
      getConfigurationSetEventDestinations: bindOperation(
        getConfigurationSetEventDestinationsOperation(),
      ),
      /** List all of the configuration sets associated with your Amazon Pinpoint account in the current region. */
      listConfigurationSets: bindOperation(listConfigurationSetsOperation()),
      /** Create a new voice message and send it to a recipient's phone number. */
      sendVoiceMessage: bindOperation(sendVoiceMessageOperation()),
      /** Update an event destination in a configuration set. An event destination is a location that you publish information about your voice calls to. For example, you can log an event to an Amazon CloudWatch destination when a call fails. Success means AWS accepted the request. */
      updateConfigurationSetEventDestination: bindOperation(
        updateConfigurationSetEventDestinationOperation(),
      ),
    };
  },
);
