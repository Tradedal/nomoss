import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { pick } from "effect/Struct";
import {
  InternalServerException,
  SearchPublicRecordsRequest,
  SearchPublicRecordsResponseContent,
  ThrottlingException,
  ValidationException,
} from "./schemas.js";

export const agentDiscoveryService: AwsServiceDefinition = {
  service: "com.amazonaws.agentdiscovery#BelfryGlobalDP",
  version: "2022-07-26",
  protocol: "restJson1",
  signingName: "agent-discovery",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://agent-discovery.{region}.amazonaws.com",
      },
      {
        locations: ["ap-northeast-1", "eu-west-1", "us-east-1"],
        url: "https://agent-discovery.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://agent-discovery.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://agent-discovery.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://agent-discovery.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://agent-discovery.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://agent-discovery.{region}.amazonaws.eu",
      },
    ],
    fips: [],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://agent-discovery.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://agent-discovery.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://agent-discovery.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://agent-discovery.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://agent-discovery.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://agent-discovery.{region}.api.amazonwebservices.eu",
      },
    ],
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

const agentDiscoveryErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const agentDiscoveryErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const agentDiscoveryErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const searchPublicRecordsOperation = () =>
  ({
    name: "SearchPublicRecords",
    method: "POST",
    path: "/records/search",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchPublicRecordsRequest.mapFields(
        pick(["maxResults", "nextToken", "query", "filters"]),
      ),
    },
    input: SearchPublicRecordsRequest,
    output: SearchPublicRecordsResponseContent,
    errors: [
      agentDiscoveryErrorInternalServerException,
      agentDiscoveryErrorThrottlingException,
      agentDiscoveryErrorValidationException,
    ],
  }) as const;

/** Search public agent records across the authoritative + crawler indexes. Hybrid keyword + neural ranking, merged and fused (weighted RRF), with filters, org governance policy, and descriptor-visibility enforcement applied server-side. Public, authenticated (D-1). This call returns one page. Use searchPublicRecordsPages to read subsequent pages. */
export const makeSearchPublicRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentDiscoveryService)(searchPublicRecordsOperation()),
  );

/** The makeAgentDiscoveryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAgentDiscoveryClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(agentDiscoveryService);
    const bindOperationPages = aws.bindOperationPages(agentDiscoveryService);
    const searchPublicRecordsOperationDefinition =
      searchPublicRecordsOperation();
    return {
      /** Search public agent records across the authoritative + crawler indexes. Hybrid keyword + neural ranking, merged and fused (weighted RRF), with filters, org governance policy, and descriptor-visibility enforcement applied server-side. Public, authenticated (D-1). This call returns one page. Use searchPublicRecordsPages to read subsequent pages. */
      searchPublicRecords: bindOperation(
        searchPublicRecordsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchPublicRecordsPages: bindOperationPages(
        searchPublicRecordsOperationDefinition,
      ),
    };
  },
);
