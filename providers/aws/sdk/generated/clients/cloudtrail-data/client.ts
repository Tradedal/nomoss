import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  ChannelInsufficientPermission as Schemas_ChannelInsufficientPermission,
  ChannelNotFound as Schemas_ChannelNotFound,
  ChannelUnsupportedSchema as Schemas_ChannelUnsupportedSchema,
  DuplicatedAuditEventId as Schemas_DuplicatedAuditEventId,
  InvalidChannelARN as Schemas_InvalidChannelARN,
  PutAuditEventsRequest as Schemas_PutAuditEventsRequest,
  PutAuditEventsResponseContent as Schemas_PutAuditEventsResponseContent,
  UnsupportedOperationException as Schemas_UnsupportedOperationException,
} from "./schemas.js";

export const cloudTrailDataService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudtraildata#CloudTrailDataService",
  version: "2021-08-11",
  protocol: "restJson1",
  signingName: "cloudtrail-data",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudtrail-data.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudtrail-data.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudtrail-data.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudtrail-data.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudtrail-data.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudtrail-data.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudtrail-data-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudtrail-data-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudtrail-data-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudtrail-data-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudtrail-data-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudtrail-data-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudtrail-data.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudtrail-data.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudtrail-data.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudtrail-data.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudtrail-data.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudtrail-data.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudtrail-data-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudtrail-data-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudtrail-data-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudtrail-data-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudtrail-data-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudtrail-data-fips.{region}.api.amazonwebservices.eu",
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

const cloudTrailDataErrorChannelInsufficientPermission = {
  name: "ChannelInsufficientPermission",
  retryable: null,
  schema: Schemas_ChannelInsufficientPermission,
};

const cloudTrailDataErrorChannelNotFound = {
  name: "ChannelNotFound",
  retryable: null,
  schema: Schemas_ChannelNotFound,
};

const cloudTrailDataErrorChannelUnsupportedSchema = {
  name: "ChannelUnsupportedSchema",
  retryable: null,
  schema: Schemas_ChannelUnsupportedSchema,
};

const cloudTrailDataErrorDuplicatedAuditEventId = {
  name: "DuplicatedAuditEventId",
  retryable: null,
  schema: Schemas_DuplicatedAuditEventId,
};

const cloudTrailDataErrorInvalidChannelARN = {
  name: "InvalidChannelARN",
  retryable: null,
  schema: Schemas_InvalidChannelARN,
};

const cloudTrailDataErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: Schemas_UnsupportedOperationException,
};

const putAuditEventsOperation = () =>
  ({
    name: "PutAuditEvents",
    method: "POST",
    path: "/PutAuditEvents",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_PutAuditEventsRequest.mapFields(
        FxStruct_pick(["channelArn", "externalId"]),
      ),
      payload: Schemas_PutAuditEventsRequest.mapFields(
        FxStruct_pick(["auditEvents"]),
      ),
    },
    input: Schemas_PutAuditEventsRequest,
    output: Schemas_PutAuditEventsResponseContent,
    errors: [
      cloudTrailDataErrorChannelInsufficientPermission,
      cloudTrailDataErrorChannelNotFound,
      cloudTrailDataErrorChannelUnsupportedSchema,
      cloudTrailDataErrorDuplicatedAuditEventId,
      cloudTrailDataErrorInvalidChannelARN,
      cloudTrailDataErrorUnsupportedOperationException,
    ],
  }) as const;

/** Ingests your application events into CloudTrail Lake. A required parameter, auditEvents, accepts the JSON records (also called payload) of events that you want CloudTrail to ingest. You can add up to 100 of these events (or up to 1 MB) per PutAuditEvents request. */
export const makePutAuditEvents = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailDataService)(putAuditEventsOperation()),
  );

/** The makeCloudTrailDataClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudTrailDataClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudTrailDataService);
    return {
      /** Ingests your application events into CloudTrail Lake. A required parameter, auditEvents, accepts the JSON records (also called payload) of events that you want CloudTrail to ingest. You can add up to 100 of these events (or up to 1 MB) per PutAuditEvents request. */
      putAuditEvents: bindOperation(putAuditEventsOperation()),
    };
  },
);
