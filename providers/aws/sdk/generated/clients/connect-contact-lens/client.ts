import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  InternalServiceException as Schemas_InternalServiceException,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListRealtimeContactAnalysisSegmentsRequest as Schemas_ListRealtimeContactAnalysisSegmentsRequest,
  ListRealtimeContactAnalysisSegmentsResponseContent as Schemas_ListRealtimeContactAnalysisSegmentsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ThrottlingException as Schemas_ThrottlingException,
} from "./schemas.js";

export const connectContactLensService: AwsServiceDefinition = {
  service: "com.amazonaws.connectcontactlens#AmazonConnectContactLens",
  version: "2020-08-21",
  protocol: "restJson1",
  signingName: "connect",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://contact-lens.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://contact-lens.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://contact-lens.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://contact-lens.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://contact-lens.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://contact-lens.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://contact-lens-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://contact-lens-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://contact-lens-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://contact-lens-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://contact-lens-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://contact-lens-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://contact-lens.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://contact-lens.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://contact-lens.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://contact-lens.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://contact-lens.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://contact-lens.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://contact-lens-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://contact-lens-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://contact-lens-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://contact-lens-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://contact-lens-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://contact-lens-fips.{region}.api.amazonwebservices.eu",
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

const connectContactLensErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const connectContactLensErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: Schemas_InternalServiceException,
};

const connectContactLensErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const connectContactLensErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const connectContactLensErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const listRealtimeContactAnalysisSegmentsOperation = () =>
  ({
    name: "ListRealtimeContactAnalysisSegments",
    method: "POST",
    path: "/realtime-contact-analysis/analysis-segments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRealtimeContactAnalysisSegmentsRequest.mapFields(
        FxStruct_pick(["NextToken", "InstanceId", "MaxResults", "ContactId"]),
      ),
    },
    input: Schemas_ListRealtimeContactAnalysisSegmentsRequest,
    output: Schemas_ListRealtimeContactAnalysisSegmentsResponseContent,
    errors: [
      connectContactLensErrorAccessDeniedException,
      connectContactLensErrorInternalServiceException,
      connectContactLensErrorInvalidRequestException,
      connectContactLensErrorResourceNotFoundException,
      connectContactLensErrorThrottlingException,
    ],
  }) as const;

/** Provides a list of analysis segments for a real-time analysis session for voice. This call returns one page. Use listRealtimeContactAnalysisSegmentsPages to read subsequent pages. */
export const makeListRealtimeContactAnalysisSegments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectContactLensService)(
      listRealtimeContactAnalysisSegmentsOperation(),
    ),
  );

/** The makeConnectContactLensClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConnectContactLensClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(connectContactLensService);
    const bindOperationPages = aws.bindOperationPages(
      connectContactLensService,
    );
    const listRealtimeContactAnalysisSegmentsOperationDefinition =
      listRealtimeContactAnalysisSegmentsOperation();
    return {
      /** Provides a list of analysis segments for a real-time analysis session for voice. This call returns one page. Use listRealtimeContactAnalysisSegmentsPages to read subsequent pages. */
      listRealtimeContactAnalysisSegments: bindOperation(
        listRealtimeContactAnalysisSegmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRealtimeContactAnalysisSegmentsPages: bindOperationPages(
        listRealtimeContactAnalysisSegmentsOperationDefinition,
      ),
    };
  },
);
