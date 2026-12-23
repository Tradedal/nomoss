import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  CreateAbuseReportRequest,
  CreateAbuseReportResponseContent,
  GetAbuseReportStatusRequest,
  GetAbuseReportStatusResponseContent,
  InternalServerException,
  ListAbuseReportStatusesRequest,
  ListAbuseReportStatusesResponseContent,
  ResourceNotFoundException,
  SubmissionRequirementException,
  ThrottlingException,
  ValidationException,
} from "./schemas.js";

export const abuseSignalService: AwsServiceDefinition = {
  service: "com.amazonaws.abusesignal#AbuseReportApi",
  version: "2026-01-12",
  protocol: "restJson1",
  signingName: "abuse",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://abuse.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://abuse.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://abuse.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://abuse.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://abuse.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://abuse.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://abuse-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://abuse-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://abuse-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://abuse-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://abuse-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://abuse-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://abuse.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://abuse.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://abuse.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://abuse.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://abuse.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://abuse.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://abuse-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://abuse-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://abuse-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://abuse-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://abuse-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://abuse-fips.{region}.api.amazonwebservices.eu",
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

const abuseSignalErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const abuseSignalErrorSubmissionRequirementException = {
  name: "SubmissionRequirementException",
  retryable: null,
  schema: SubmissionRequirementException,
};

const abuseSignalErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const abuseSignalErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const abuseSignalErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const abuseSignalErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const abuseSignalErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const createAbuseReportOperation = () =>
  ({
    name: "CreateAbuseReport",
    method: "POST",
    path: "/v1/abuse",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateAbuseReportRequest.mapFields(
        pick(["clientToken", "report", "correlationId"]),
      ),
    },
    input: CreateAbuseReportRequest,
    output: CreateAbuseReportResponseContent,
    errors: [
      abuseSignalErrorConflictException,
      abuseSignalErrorSubmissionRequirementException,
      abuseSignalErrorAccessDeniedException,
      abuseSignalErrorInternalServerException,
      abuseSignalErrorThrottlingException,
      abuseSignalErrorValidationException,
    ],
  }) as const;

const getAbuseReportStatusOperation = () =>
  ({
    name: "GetAbuseReportStatus",
    method: "GET",
    path: "/v1/abuse/:reportId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAbuseReportStatusRequest.mapFields(pick(["reportId"])),
    },
    input: GetAbuseReportStatusRequest,
    output: GetAbuseReportStatusResponseContent,
    errors: [
      abuseSignalErrorResourceNotFoundException,
      abuseSignalErrorAccessDeniedException,
      abuseSignalErrorInternalServerException,
      abuseSignalErrorThrottlingException,
      abuseSignalErrorValidationException,
    ],
  }) as const;

const listAbuseReportStatusesOperation = () =>
  ({
    name: "ListAbuseReportStatuses",
    method: "GET",
    path: "/v1/abusestatuses",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAbuseReportStatusesRequest.mapFields(
        pick(["nextToken", "maxResults", "correlationId"]),
      ),
    },
    input: ListAbuseReportStatusesRequest,
    output: ListAbuseReportStatusesResponseContent,
    errors: [
      abuseSignalErrorAccessDeniedException,
      abuseSignalErrorInternalServerException,
      abuseSignalErrorThrottlingException,
      abuseSignalErrorValidationException,
    ],
  }) as const;

/** Submits a structured report. Amazon Web Services validates it and returns a report ID. A successful response confirms that Amazon Web Services received your report. It doesn't mean that Amazon Web Services has reached an outcome. Use GetAbuseReportStatus with the report ID to check the report's status and outcome. */
export const makeCreateAbuseReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(abuseSignalService)(createAbuseReportOperation()),
  );

/** Retrieves the current processing status of a previously submitted abuse report, including the status, submission timestamp, and last-update time. */
export const makeGetAbuseReportStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(abuseSignalService)(getAbuseReportStatusOperation()),
  );

/** Lists abuse report statuses for the calling account, ordered by submission time, with optional filtering and pagination. This call returns one page. Use listAbuseReportStatusesPages to read subsequent pages. */
export const makeListAbuseReportStatuses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(abuseSignalService)(listAbuseReportStatusesOperation()),
  );

/** The makeAbuseSignalClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAbuseSignalClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(abuseSignalService);
  const bindOperationPages = aws.bindOperationPages(abuseSignalService);
  const listAbuseReportStatusesOperationDefinition =
    listAbuseReportStatusesOperation();
  return {
    /** Submits a structured report. Amazon Web Services validates it and returns a report ID. A successful response confirms that Amazon Web Services received your report. It doesn't mean that Amazon Web Services has reached an outcome. Use GetAbuseReportStatus with the report ID to check the report's status and outcome. */
    createAbuseReport: bindOperation(createAbuseReportOperation()),
    /** Retrieves the current processing status of a previously submitted abuse report, including the status, submission timestamp, and last-update time. */
    getAbuseReportStatus: bindOperation(getAbuseReportStatusOperation()),
    /** Lists abuse report statuses for the calling account, ordered by submission time, with optional filtering and pagination. This call returns one page. Use listAbuseReportStatusesPages to read subsequent pages. */
    listAbuseReportStatuses: bindOperation(
      listAbuseReportStatusesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAbuseReportStatusesPages: bindOperationPages(
      listAbuseReportStatusesOperationDefinition,
    ),
  };
});
