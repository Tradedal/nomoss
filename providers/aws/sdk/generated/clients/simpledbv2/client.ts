import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  ConflictException as Schemas_ConflictException,
  GetExportRequest as Schemas_GetExportRequest,
  GetExportResponseContent as Schemas_GetExportResponseContent,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  InvalidParameterCombinationException as Schemas_InvalidParameterCombinationException,
  InvalidParameterValueException as Schemas_InvalidParameterValueException,
  ListExportsRequest as Schemas_ListExportsRequest,
  ListExportsResponseContent as Schemas_ListExportsResponseContent,
  NoSuchDomainException as Schemas_NoSuchDomainException,
  NoSuchExportException as Schemas_NoSuchExportException,
  NumberExportsLimitExceeded as Schemas_NumberExportsLimitExceeded,
  StartDomainExportRequest as Schemas_StartDomainExportRequest,
  StartDomainExportResponseContent as Schemas_StartDomainExportResponseContent,
} from "./schemas.js";

export const simpleDBv2Service: AwsServiceDefinition = {
  service: "com.amazonaws.simpledbv2#SimpleDBv2",
  version: "2025-09-26",
  protocol: "restJson1",
  signingName: "sdb",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sdb.{region}.amazonaws.com",
      },
      {
        locations: ["us-east-1"],
        url: "https://sdb.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sdb.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sdb.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sdb.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sdb.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sdb.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sdb-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sdb-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sdb-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sdb-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sdb-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sdb-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sdb.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sdb.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sdb.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sdb.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sdb.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sdb.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sdb-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sdb-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sdb-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sdb-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sdb-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sdb-fips.{region}.api.amazonwebservices.eu",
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

const simpleDBv2ErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: Schemas_InvalidParameterValueException,
};

const simpleDBv2ErrorNoSuchExportException = {
  name: "NoSuchExportException",
  retryable: null,
  schema: Schemas_NoSuchExportException,
};

const simpleDBv2ErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const simpleDBv2ErrorNoSuchDomainException = {
  name: "NoSuchDomainException",
  retryable: null,
  schema: Schemas_NoSuchDomainException,
};

const simpleDBv2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const simpleDBv2ErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  retryable: null,
  schema: Schemas_InvalidParameterCombinationException,
};

const simpleDBv2ErrorNumberExportsLimitExceeded = {
  name: "NumberExportsLimitExceeded",
  retryable: null,
  schema: Schemas_NumberExportsLimitExceeded,
};

const getExportOperation = () =>
  ({
    name: "GetExport",
    method: "POST",
    path: "/v2/GetExport",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetExportRequest.mapFields(FxStruct_pick(["exportArn"])),
    },
    input: Schemas_GetExportRequest,
    output: Schemas_GetExportResponseContent,
    errors: [
      simpleDBv2ErrorInvalidParameterValueException,
      simpleDBv2ErrorNoSuchExportException,
    ],
  }) as const;

const listExportsOperation = () =>
  ({
    name: "ListExports",
    method: "POST",
    path: "/v2/ListExports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListExportsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "domainName"]),
      ),
    },
    input: Schemas_ListExportsRequest,
    output: Schemas_ListExportsResponseContent,
    errors: [
      simpleDBv2ErrorInvalidNextTokenException,
      simpleDBv2ErrorInvalidParameterValueException,
      simpleDBv2ErrorNoSuchDomainException,
    ],
  }) as const;

const startDomainExportOperation = () =>
  ({
    name: "StartDomainExport",
    method: "POST",
    path: "/v2/StartDomainExport",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartDomainExportRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "domainName",
          "s3SseAlgorithm",
          "s3BucketOwner",
          "s3KeyPrefix",
          "s3Bucket",
          "s3SseKmsKeyId",
        ]),
      ),
    },
    input: Schemas_StartDomainExportRequest,
    output: Schemas_StartDomainExportResponseContent,
    errors: [
      simpleDBv2ErrorConflictException,
      simpleDBv2ErrorInvalidParameterCombinationException,
      simpleDBv2ErrorInvalidParameterValueException,
      simpleDBv2ErrorNoSuchDomainException,
      simpleDBv2ErrorNumberExportsLimitExceeded,
    ],
  }) as const;

/** Returns information for an existing domain export. */
export const makeGetExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(simpleDBv2Service)(getExportOperation()),
  );

/** Lists all exports that were created. The results are paginated and can be filtered by domain name. This call returns one page. Use listExportsPages to read subsequent pages. */
export const makeListExports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(simpleDBv2Service)(listExportsOperation()),
  );

/** Initiates the export of a SimpleDB domain to an S3 bucket. */
export const makeStartDomainExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(simpleDBv2Service)(startDomainExportOperation()),
  );

/** The makeSimpleDBv2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSimpleDBv2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(simpleDBv2Service);
    const bindOperationPages = aws.bindOperationPages(simpleDBv2Service);
    const listExportsOperationDefinition = listExportsOperation();
    return {
      /** Returns information for an existing domain export. */
      getExport: bindOperation(getExportOperation()),
      /** Lists all exports that were created. The results are paginated and can be filtered by domain name. This call returns one page. Use listExportsPages to read subsequent pages. */
      listExports: bindOperation(listExportsOperationDefinition),
      /** Initiates the export of a SimpleDB domain to an S3 bucket. */
      startDomainExport: bindOperation(startDomainExportOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExportsPages: bindOperationPages(listExportsOperationDefinition),
    };
  },
);
