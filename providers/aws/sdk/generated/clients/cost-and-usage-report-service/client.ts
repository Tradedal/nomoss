import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  DeleteReportDefinitionRequest as Schemas_DeleteReportDefinitionRequest,
  DeleteReportDefinitionResponse as Schemas_DeleteReportDefinitionResponse,
  DescribeReportDefinitionsRequest as Schemas_DescribeReportDefinitionsRequest,
  DescribeReportDefinitionsResponse as Schemas_DescribeReportDefinitionsResponse,
  DuplicateReportNameException as Schemas_DuplicateReportNameException,
  InternalErrorException as Schemas_InternalErrorException,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ModifyReportDefinitionRequest as Schemas_ModifyReportDefinitionRequest,
  PutReportDefinitionRequest as Schemas_PutReportDefinitionRequest,
  ReportLimitReachedException as Schemas_ReportLimitReachedException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const costAndUsageReportServiceService: AwsServiceDefinition = {
  service:
    "com.amazonaws.costandusagereportservice#AWSOrigamiServiceGatewayService",
  version: "2017-01-06",
  protocol: "awsJson1_1",
  signingName: "cur",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cur.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cur.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cur.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cur.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cur.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cur.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cur-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cur-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cur-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cur-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cur-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cur-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cur.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cur.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cur.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cur.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cur.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cur.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cur-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cur-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cur-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cur-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cur-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cur-fips.{region}.api.amazonwebservices.eu",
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

const costAndUsageReportServiceErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const costAndUsageReportServiceErrorInternalErrorException = {
  name: "InternalErrorException",
  retryable: null,
  schema: Schemas_InternalErrorException,
};

const costAndUsageReportServiceErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const costAndUsageReportServiceErrorDuplicateReportNameException = {
  name: "DuplicateReportNameException",
  retryable: null,
  schema: Schemas_DuplicateReportNameException,
};

const costAndUsageReportServiceErrorReportLimitReachedException = {
  name: "ReportLimitReachedException",
  retryable: null,
  schema: Schemas_ReportLimitReachedException,
};

const deleteReportDefinitionOperation = () =>
  ({
    name: "DeleteReportDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrigamiServiceGatewayService.DeleteReportDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteReportDefinitionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteReportDefinitionRequest,
    output: Schemas_DeleteReportDefinitionResponse,
    errors: [
      costAndUsageReportServiceErrorValidationException,
      costAndUsageReportServiceErrorInternalErrorException,
    ],
  }) as const;

const describeReportDefinitionsOperation = () =>
  ({
    name: "DescribeReportDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSOrigamiServiceGatewayService.DescribeReportDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeReportDefinitionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReportDefinitionsRequest,
    output: Schemas_DescribeReportDefinitionsResponse,
    errors: [costAndUsageReportServiceErrorInternalErrorException],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrigamiServiceGatewayService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      costAndUsageReportServiceErrorResourceNotFoundException,
      costAndUsageReportServiceErrorValidationException,
      costAndUsageReportServiceErrorInternalErrorException,
    ],
  }) as const;

const modifyReportDefinitionOperation = () =>
  ({
    name: "ModifyReportDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrigamiServiceGatewayService.ModifyReportDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyReportDefinitionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyReportDefinitionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      costAndUsageReportServiceErrorValidationException,
      costAndUsageReportServiceErrorInternalErrorException,
    ],
  }) as const;

const putReportDefinitionOperation = () =>
  ({
    name: "PutReportDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrigamiServiceGatewayService.PutReportDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutReportDefinitionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutReportDefinitionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      costAndUsageReportServiceErrorDuplicateReportNameException,
      costAndUsageReportServiceErrorReportLimitReachedException,
      costAndUsageReportServiceErrorResourceNotFoundException,
      costAndUsageReportServiceErrorValidationException,
      costAndUsageReportServiceErrorInternalErrorException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrigamiServiceGatewayService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      costAndUsageReportServiceErrorResourceNotFoundException,
      costAndUsageReportServiceErrorValidationException,
      costAndUsageReportServiceErrorInternalErrorException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSOrigamiServiceGatewayService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      costAndUsageReportServiceErrorResourceNotFoundException,
      costAndUsageReportServiceErrorValidationException,
      costAndUsageReportServiceErrorInternalErrorException,
    ],
  }) as const;

/** Deletes the specified report. Any tags associated with the report are also deleted. */
export const makeDeleteReportDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costAndUsageReportServiceService)(
      deleteReportDefinitionOperation(),
    ),
  );

/** Lists the Amazon Web Services Cost and Usage Report available to this account. This call returns one page. Use describeReportDefinitionsPages to read subsequent pages. */
export const makeDescribeReportDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costAndUsageReportServiceService)(
      describeReportDefinitionsOperation(),
    ),
  );

/** Lists the tags associated with the specified report definition. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costAndUsageReportServiceService)(
      listTagsForResourceOperation(),
    ),
  );

/** Allows you to programmatically update your report preferences. Success means AWS accepted the request. */
export const makeModifyReportDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costAndUsageReportServiceService)(
      modifyReportDefinitionOperation(),
    ),
  );

/** Creates a new report using the description that you provide. Success means AWS accepted the request. */
export const makePutReportDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costAndUsageReportServiceService)(
      putReportDefinitionOperation(),
    ),
  );

/** Associates a set of tags with a report definition. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costAndUsageReportServiceService)(tagResourceOperation()),
  );

/** Disassociates a set of tags from a report definition. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costAndUsageReportServiceService)(
      untagResourceOperation(),
    ),
  );

/** The makeCostAndUsageReportServiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCostAndUsageReportServiceClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(costAndUsageReportServiceService);
    const bindOperationPages = aws.bindOperationPages(
      costAndUsageReportServiceService,
    );
    const describeReportDefinitionsOperationDefinition =
      describeReportDefinitionsOperation();
    return {
      /** Deletes the specified report. Any tags associated with the report are also deleted. */
      deleteReportDefinition: bindOperation(deleteReportDefinitionOperation()),
      /** Lists the Amazon Web Services Cost and Usage Report available to this account. This call returns one page. Use describeReportDefinitionsPages to read subsequent pages. */
      describeReportDefinitions: bindOperation(
        describeReportDefinitionsOperationDefinition,
      ),
      /** Lists the tags associated with the specified report definition. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Allows you to programmatically update your report preferences. Success means AWS accepted the request. */
      modifyReportDefinition: bindOperation(modifyReportDefinitionOperation()),
      /** Creates a new report using the description that you provide. Success means AWS accepted the request. */
      putReportDefinition: bindOperation(putReportDefinitionOperation()),
      /** Associates a set of tags with a report definition. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Disassociates a set of tags from a report definition. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReportDefinitionsPages: bindOperationPages(
        describeReportDefinitionsOperationDefinition,
      ),
    };
  },
);
