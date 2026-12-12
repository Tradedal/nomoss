import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ClientLimitExceededException as Schemas_ClientLimitExceededException,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  JoinStorageSessionAsViewerInput as Schemas_JoinStorageSessionAsViewerInput,
  JoinStorageSessionInput as Schemas_JoinStorageSessionInput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
} from "./schemas.js";

export const kinesisVideoWebRtcStorageService: AwsServiceDefinition = {
  service:
    "com.amazonaws.kinesisvideowebrtcstorage#AWSAcuityRoutingServiceLambda",
  version: "2018-05-10",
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

const kinesisVideoWebRtcStorageErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const kinesisVideoWebRtcStorageErrorClientLimitExceededException = {
  name: "ClientLimitExceededException",
  retryable: null,
  schema: Schemas_ClientLimitExceededException,
};

const kinesisVideoWebRtcStorageErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const kinesisVideoWebRtcStorageErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const joinStorageSessionOperation = () =>
  ({
    name: "JoinStorageSession",
    method: "POST",
    path: "/joinStorageSession",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_JoinStorageSessionInput.mapFields(
        FxStruct_pick(["channelArn"]),
      ),
    },
    input: Schemas_JoinStorageSessionInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoWebRtcStorageErrorAccessDeniedException,
      kinesisVideoWebRtcStorageErrorClientLimitExceededException,
      kinesisVideoWebRtcStorageErrorInvalidArgumentException,
      kinesisVideoWebRtcStorageErrorResourceNotFoundException,
    ],
  }) as const;

const joinStorageSessionAsViewerOperation = () =>
  ({
    name: "JoinStorageSessionAsViewer",
    method: "POST",
    path: "/joinStorageSessionAsViewer",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_JoinStorageSessionAsViewerInput.mapFields(
        FxStruct_pick(["channelArn", "clientId"]),
      ),
    },
    input: Schemas_JoinStorageSessionAsViewerInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      kinesisVideoWebRtcStorageErrorAccessDeniedException,
      kinesisVideoWebRtcStorageErrorClientLimitExceededException,
      kinesisVideoWebRtcStorageErrorInvalidArgumentException,
      kinesisVideoWebRtcStorageErrorResourceNotFoundException,
    ],
  }) as const;

/** Before using this API, you must call the GetSignalingChannelEndpoint API to request the WEBRTC endpoint. You then specify the endpoint and region in your JoinStorageSession API request. Success means AWS accepted the request. */
export const makeJoinStorageSession = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisVideoWebRtcStorageService)(
      joinStorageSessionOperation(),
    ),
  );

/** Join the ongoing one way-video and/or multi-way audio WebRTC session as a viewer for an input channel. If there’s no existing session for the channel, create a new streaming session and provide the Amazon Resource Name (ARN) of the signaling channel (channelArn) and client id (clientId). Success means AWS accepted the request. */
export const makeJoinStorageSessionAsViewer = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(kinesisVideoWebRtcStorageService)(
      joinStorageSessionAsViewerOperation(),
    ),
  );

/** The makeKinesisVideoWebRTCStorageClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKinesisVideoWebRTCStorageClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(kinesisVideoWebRtcStorageService);
    return {
      /** Before using this API, you must call the GetSignalingChannelEndpoint API to request the WEBRTC endpoint. You then specify the endpoint and region in your JoinStorageSession API request. Success means AWS accepted the request. */
      joinStorageSession: bindOperation(joinStorageSessionOperation()),
      /** Join the ongoing one way-video and/or multi-way audio WebRTC session as a viewer for an input channel. If there’s no existing session for the channel, create a new streaming session and provide the Amazon Resource Name (ARN) of the signaling channel (channelArn) and client id (clientId). Success means AWS accepted the request. */
      joinStorageSessionAsViewer: bindOperation(
        joinStorageSessionAsViewerOperation(),
      ),
    };
  },
);
