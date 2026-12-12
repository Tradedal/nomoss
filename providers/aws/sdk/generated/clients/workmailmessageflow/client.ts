import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
} from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  GetRawMessageContentRequest as Schemas_GetRawMessageContentRequest,
  InvalidContentLocation as Schemas_InvalidContentLocation,
  MessageFrozen as Schemas_MessageFrozen,
  MessageRejected as Schemas_MessageRejected,
  PutRawMessageContentRequest as Schemas_PutRawMessageContentRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
} from "./schemas.js";

export const workMailMessageFlowService: AwsServiceDefinition = {
  service: "com.amazonaws.workmailmessageflow#GiraffeMessageInTransitService",
  version: "2019-05-01",
  protocol: "restJson1",
  signingName: "workmailmessageflow",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workmailmessageflow.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://workmailmessageflow.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workmailmessageflow.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workmailmessageflow.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workmailmessageflow.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workmailmessageflow.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workmailmessageflow-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://workmailmessageflow-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workmailmessageflow-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workmailmessageflow-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workmailmessageflow-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workmailmessageflow-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workmailmessageflow.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workmailmessageflow.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workmailmessageflow.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workmailmessageflow.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workmailmessageflow.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workmailmessageflow.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workmailmessageflow-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workmailmessageflow-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workmailmessageflow-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workmailmessageflow-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workmailmessageflow-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workmailmessageflow-fips.{region}.api.amazonwebservices.eu",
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

const workMailMessageFlowErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const workMailMessageFlowErrorInvalidContentLocation = {
  name: "InvalidContentLocation",
  retryable: null,
  schema: Schemas_InvalidContentLocation,
};

const workMailMessageFlowErrorMessageFrozen = {
  name: "MessageFrozen",
  retryable: null,
  schema: Schemas_MessageFrozen,
};

const workMailMessageFlowErrorMessageRejected = {
  name: "MessageRejected",
  retryable: null,
  schema: Schemas_MessageRejected,
};

const getRawMessageContentOperation = () =>
  ({
    name: "GetRawMessageContent",
    method: "GET",
    path: "/messages/:messageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRawMessageContentRequest.mapFields(
        FxStruct_pick(["messageId"]),
      ),
    },
    input: Schemas_GetRawMessageContentRequest,
    output: HttpApiSchema_StreamUint8Array({
      contentType: "application/octet-stream",
    }),
    errors: [workMailMessageFlowErrorResourceNotFoundException],
  }) as const;

const putRawMessageContentOperation = () =>
  ({
    name: "PutRawMessageContent",
    method: "POST",
    path: "/messages/:messageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutRawMessageContentRequest.mapFields(
        FxStruct_pick(["messageId"]),
      ),
      payload: Schemas_PutRawMessageContentRequest.mapFields(
        FxStruct_pick(["content"]),
      ),
    },
    input: Schemas_PutRawMessageContentRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workMailMessageFlowErrorInvalidContentLocation,
      workMailMessageFlowErrorMessageFrozen,
      workMailMessageFlowErrorMessageRejected,
      workMailMessageFlowErrorResourceNotFoundException,
    ],
  }) as const;

/** Retrieves the raw content of an in-transit email message, in MIME format. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetRawMessageContent = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(workMailMessageFlowService)(
        getRawMessageContentOperation(),
      ),
      FxEffect_map((response) => ({ messageContent: response })),
    ),
  );

/** Updates the raw content of an in-transit email message, in MIME format. Success means AWS accepted the request. */
export const makePutRawMessageContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workMailMessageFlowService)(
      putRawMessageContentOperation(),
    ),
  );

/** The makeWorkMailMessageFlowClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWorkMailMessageFlowClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindStreamingOperation = aws.bindStreamingOperation(
      workMailMessageFlowService,
    );
    const bindOperation = aws.bindOperation(workMailMessageFlowService);
    return {
      /** Retrieves the raw content of an in-transit email message, in MIME format. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getRawMessageContent: FxFunction_flow(
        bindStreamingOperation(getRawMessageContentOperation()),
        FxEffect_map((response) => ({ messageContent: response })),
      ),
      /** Updates the raw content of an in-transit email message, in MIME format. Success means AWS accepted the request. */
      putRawMessageContent: bindOperation(putRawMessageContentOperation()),
    };
  },
);
