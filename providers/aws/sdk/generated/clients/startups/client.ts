import { awsCborPayload } from "@nomoss/aws-sdk-core/cbor-codecs";
import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import {
  AccessDeniedException,
  GetSpendSummaryOutput,
  InternalServerException,
  ThrottlingException,
  Unit,
} from "./schemas.js";

export const startupsService: AwsServiceDefinition = {
  service: "com.amazonaws.startups#Startups",
  version: "2026-05-15",
  protocol: "rpcv2Cbor",
  signingName: "startups",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://startups.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://startups.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://startups.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://startups.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://startups.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://startups.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://startups-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://startups-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://startups-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://startups-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://startups-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://startups-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const startupsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const startupsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const startupsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const getSpendSummaryOperation = () =>
  ({
    name: "GetSpendSummary",
    method: "POST",
    path: "/service/Startups/operation/GetSpendSummary",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Unit) },
    input: Unit,
    output: awsCborPayload(GetSpendSummaryOutput),
    errors: [
      startupsErrorAccessDeniedException,
      startupsErrorThrottlingException,
      startupsErrorInternalServerException,
    ],
  }) as const;

/** A startup-centric summary of the key spend metrics for your account */
export const makeGetSpendSummary = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(startupsService)(getSpendSummaryOperation()),
  );

/** The makeStartupsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeStartupsClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(startupsService);
  return {
    /** A startup-centric summary of the key spend metrics for your account */
    getSpendSummary: bindOperation(getSpendSummaryOperation()),
  };
});
