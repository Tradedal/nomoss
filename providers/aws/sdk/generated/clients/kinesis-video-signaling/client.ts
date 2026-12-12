import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  ClientLimitExceededException as Schemas_ClientLimitExceededException,
  GetIceServerConfigRequest as Schemas_GetIceServerConfigRequest,
  GetIceServerConfigResponseContent as Schemas_GetIceServerConfigResponseContent,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  InvalidClientException as Schemas_InvalidClientException,
  NotAuthorizedException as Schemas_NotAuthorizedException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendAlexaOfferToMasterRequest as Schemas_SendAlexaOfferToMasterRequest,
  SendAlexaOfferToMasterResponseContent as Schemas_SendAlexaOfferToMasterResponseContent,
  SessionExpiredException as Schemas_SessionExpiredException,
} from "./schemas.js";

export const kinesisVideoSignalingService: AwsServiceDefinition = {
  service: "com.amazonaws.kinesisvideosignaling#AWSAcuitySignalingService",
  version: "2019-12-04",
  protocol: "restJson1",
  signingName: "kinesisvideo",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo-fips.{region}.api.amazonwebservices.eu",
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

const kinesisVideoSignalingErrorClientLimitExceededException = {
  name: "ClientLimitExceededException",
  retryable: null,
  schema: Schemas_ClientLimitExceededException,
};

const kinesisVideoSignalingErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const kinesisVideoSignalingErrorInvalidClientException = {
  name: "InvalidClientException",
  retryable: null,
  schema: Schemas_InvalidClientException,
};

const kinesisVideoSignalingErrorNotAuthorizedException = {
  name: "NotAuthorizedException",
  retryable: null,
  schema: Schemas_NotAuthorizedException,
};

const kinesisVideoSignalingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const kinesisVideoSignalingErrorSessionExpiredException = {
  name: "SessionExpiredException",
  retryable: null,
  schema: Schemas_SessionExpiredException,
};

const getIceServerConfigOperation = () =>
  ({
    name: "GetIceServerConfig",
    method: "POST",
    path: "/v1/get-ice-server-config",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetIceServerConfigRequest.mapFields(
        FxStruct_pick(["ChannelARN", "Username", "ClientId", "Service"]),
      ),
    },
    input: Schemas_GetIceServerConfigRequest,
    output: Schemas_GetIceServerConfigResponseContent,
    errors: [
      kinesisVideoSignalingErrorClientLimitExceededException,
      kinesisVideoSignalingErrorInvalidArgumentException,
      kinesisVideoSignalingErrorInvalidClientException,
      kinesisVideoSignalingErrorNotAuthorizedException,
      kinesisVideoSignalingErrorResourceNotFoundException,
      kinesisVideoSignalingErrorSessionExpiredException,
    ],
  }) as const;

const sendAlexaOfferToMasterOperation = () =>
  ({
    name: "SendAlexaOfferToMaster",
    method: "POST",
    path: "/v1/send-alexa-offer-to-master",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SendAlexaOfferToMasterRequest.mapFields(
        FxStruct_pick(["ChannelARN", "SenderClientId", "MessagePayload"]),
      ),
    },
    input: Schemas_SendAlexaOfferToMasterRequest,
    output: Schemas_SendAlexaOfferToMasterResponseContent,
    errors: [
      kinesisVideoSignalingErrorClientLimitExceededException,
      kinesisVideoSignalingErrorInvalidArgumentException,
      kinesisVideoSignalingErrorNotAuthorizedException,
      kinesisVideoSignalingErrorResourceNotFoundException,
    ],
  }) as const;

/** Gets the Interactive Connectivity Establishment (ICE) server configuration information, including URIs, username, and password which can be used to configure the WebRTC connection. The ICE component uses this configuration information to setup the WebRTC connection, including authenticating with the Traversal Using Relays around NAT (TURN) relay server. */
export const makeGetIceServerConfig = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisVideoSignalingService)(
      getIceServerConfigOperation(),
    ),
  );

/** This API allows you to connect WebRTC-enabled devices with Alexa display devices. When invoked, it sends the Alexa Session Description Protocol (SDP) offer to the master peer. The offer is delivered as soon as the master is connected to the specified signaling channel. This API returns the SDP answer from the connected master. If the master is not connected to the signaling channel, redelivery requests are made until the message expires. */
export const makeSendAlexaOfferToMaster = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisVideoSignalingService)(
      sendAlexaOfferToMasterOperation(),
    ),
  );

/** The makeKinesisVideoSignalingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKinesisVideoSignalingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(kinesisVideoSignalingService);
    return {
      /** Gets the Interactive Connectivity Establishment (ICE) server configuration information, including URIs, username, and password which can be used to configure the WebRTC connection. The ICE component uses this configuration information to setup the WebRTC connection, including authenticating with the Traversal Using Relays around NAT (TURN) relay server. */
      getIceServerConfig: bindOperation(getIceServerConfigOperation()),
      /** This API allows you to connect WebRTC-enabled devices with Alexa display devices. When invoked, it sends the Alexa Session Description Protocol (SDP) offer to the master peer. The offer is delivered as soon as the master is connected to the specified signaling channel. This API returns the SDP answer from the connected master. If the master is not connected to the signaling channel, redelivery requests are made until the message expires. */
      sendAlexaOfferToMaster: bindOperation(sendAlexaOfferToMasterOperation()),
    };
  },
);
