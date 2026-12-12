import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  ConstraintViolationException as Schemas_ConstraintViolationException,
  DescribeReportCreationInput as Schemas_DescribeReportCreationInput,
  DescribeReportCreationOutput as Schemas_DescribeReportCreationOutput,
  GetComplianceSummaryInput as Schemas_GetComplianceSummaryInput,
  GetComplianceSummaryOutput as Schemas_GetComplianceSummaryOutput,
  GetResourcesInput as Schemas_GetResourcesInput,
  GetResourcesOutput as Schemas_GetResourcesOutput,
  GetTagKeysInput as Schemas_GetTagKeysInput,
  GetTagKeysOutput as Schemas_GetTagKeysOutput,
  GetTagValuesInput as Schemas_GetTagValuesInput,
  GetTagValuesOutput as Schemas_GetTagValuesOutput,
  InternalServiceException as Schemas_InternalServiceException,
  InvalidParameterException as Schemas_InvalidParameterException,
  ListRequiredTagsInput as Schemas_ListRequiredTagsInput,
  ListRequiredTagsOutput as Schemas_ListRequiredTagsOutput,
  PaginationTokenExpiredException as Schemas_PaginationTokenExpiredException,
  StartReportCreationInput as Schemas_StartReportCreationInput,
  TagResourcesInput as Schemas_TagResourcesInput,
  TagResourcesOutput as Schemas_TagResourcesOutput,
  ThrottledException as Schemas_ThrottledException,
  UntagResourcesInput as Schemas_UntagResourcesInput,
  UntagResourcesOutput as Schemas_UntagResourcesOutput,
} from "./schemas.js";

export const resourceGroupsTaggingApiService: AwsServiceDefinition = {
  service:
    "com.amazonaws.resourcegroupstaggingapi#ResourceGroupsTaggingAPI_20170126",
  version: "2017-01-26",
  protocol: "awsJson1_1",
  signingName: "tagging",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://tagging.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://tagging.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://tagging.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://tagging.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://tagging.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://tagging.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://tagging-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://tagging-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://tagging-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://tagging-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://tagging-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://tagging-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://tagging.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://tagging.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://tagging.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://tagging.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://tagging.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://tagging.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://tagging-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://tagging-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://tagging-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://tagging-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://tagging-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://tagging-fips.{region}.api.amazonwebservices.eu",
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

const resourceGroupsTaggingApiErrorConstraintViolationException = {
  name: "ConstraintViolationException",
  retryable: null,
  schema: Schemas_ConstraintViolationException,
};

const resourceGroupsTaggingApiErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const resourceGroupsTaggingApiErrorThrottledException = {
  name: "ThrottledException",
  retryable: null,
  schema: Schemas_ThrottledException,
};

const resourceGroupsTaggingApiErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: Schemas_InternalServiceException,
};

const resourceGroupsTaggingApiErrorPaginationTokenExpiredException = {
  name: "PaginationTokenExpiredException",
  retryable: null,
  schema: Schemas_PaginationTokenExpiredException,
};

const resourceGroupsTaggingApiErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const describeReportCreationOperation = () =>
  ({
    name: "DescribeReportCreation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ResourceGroupsTaggingAPI_20170126.DescribeReportCreation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeReportCreationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReportCreationInput,
    output: Schemas_DescribeReportCreationOutput,
    errors: [
      resourceGroupsTaggingApiErrorConstraintViolationException,
      resourceGroupsTaggingApiErrorInvalidParameterException,
      resourceGroupsTaggingApiErrorThrottledException,
      resourceGroupsTaggingApiErrorInternalServiceException,
    ],
  }) as const;

const getComplianceSummaryOperation = () =>
  ({
    name: "GetComplianceSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ResourceGroupsTaggingAPI_20170126.GetComplianceSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PaginationToken",
      outputToken: "PaginationToken",
    },
    requestFields: {
      payload: Schemas_GetComplianceSummaryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetComplianceSummaryInput,
    output: Schemas_GetComplianceSummaryOutput,
    errors: [
      resourceGroupsTaggingApiErrorConstraintViolationException,
      resourceGroupsTaggingApiErrorInvalidParameterException,
      resourceGroupsTaggingApiErrorThrottledException,
      resourceGroupsTaggingApiErrorInternalServiceException,
    ],
  }) as const;

const getResourcesOperation = () =>
  ({
    name: "GetResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ResourceGroupsTaggingAPI_20170126.GetResources",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PaginationToken",
      outputToken: "PaginationToken",
    },
    requestFields: {
      payload: Schemas_GetResourcesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetResourcesInput,
    output: Schemas_GetResourcesOutput,
    errors: [
      resourceGroupsTaggingApiErrorInvalidParameterException,
      resourceGroupsTaggingApiErrorPaginationTokenExpiredException,
      resourceGroupsTaggingApiErrorThrottledException,
      resourceGroupsTaggingApiErrorInternalServiceException,
    ],
  }) as const;

const getTagKeysOperation = () =>
  ({
    name: "GetTagKeys",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ResourceGroupsTaggingAPI_20170126.GetTagKeys",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PaginationToken",
      outputToken: "PaginationToken",
    },
    requestFields: {
      payload: Schemas_GetTagKeysInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTagKeysInput,
    output: Schemas_GetTagKeysOutput,
    errors: [
      resourceGroupsTaggingApiErrorInvalidParameterException,
      resourceGroupsTaggingApiErrorPaginationTokenExpiredException,
      resourceGroupsTaggingApiErrorThrottledException,
      resourceGroupsTaggingApiErrorInternalServiceException,
    ],
  }) as const;

const getTagValuesOperation = () =>
  ({
    name: "GetTagValues",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ResourceGroupsTaggingAPI_20170126.GetTagValues",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PaginationToken",
      outputToken: "PaginationToken",
    },
    requestFields: {
      payload: Schemas_GetTagValuesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTagValuesInput,
    output: Schemas_GetTagValuesOutput,
    errors: [
      resourceGroupsTaggingApiErrorInvalidParameterException,
      resourceGroupsTaggingApiErrorPaginationTokenExpiredException,
      resourceGroupsTaggingApiErrorThrottledException,
      resourceGroupsTaggingApiErrorInternalServiceException,
    ],
  }) as const;

const listRequiredTagsOperation = () =>
  ({
    name: "ListRequiredTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ResourceGroupsTaggingAPI_20170126.ListRequiredTags",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRequiredTagsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRequiredTagsInput,
    output: Schemas_ListRequiredTagsOutput,
    errors: [
      resourceGroupsTaggingApiErrorInvalidParameterException,
      resourceGroupsTaggingApiErrorPaginationTokenExpiredException,
      resourceGroupsTaggingApiErrorThrottledException,
      resourceGroupsTaggingApiErrorInternalServiceException,
    ],
  }) as const;

const startReportCreationOperation = () =>
  ({
    name: "StartReportCreation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ResourceGroupsTaggingAPI_20170126.StartReportCreation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartReportCreationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartReportCreationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      resourceGroupsTaggingApiErrorConcurrentModificationException,
      resourceGroupsTaggingApiErrorConstraintViolationException,
      resourceGroupsTaggingApiErrorInvalidParameterException,
      resourceGroupsTaggingApiErrorThrottledException,
      resourceGroupsTaggingApiErrorInternalServiceException,
    ],
  }) as const;

const tagResourcesOperation = () =>
  ({
    name: "TagResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ResourceGroupsTaggingAPI_20170126.TagResources",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourcesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourcesInput,
    output: Schemas_TagResourcesOutput,
    errors: [
      resourceGroupsTaggingApiErrorInvalidParameterException,
      resourceGroupsTaggingApiErrorThrottledException,
      resourceGroupsTaggingApiErrorInternalServiceException,
    ],
  }) as const;

const untagResourcesOperation = () =>
  ({
    name: "UntagResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ResourceGroupsTaggingAPI_20170126.UntagResources",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourcesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourcesInput,
    output: Schemas_UntagResourcesOutput,
    errors: [
      resourceGroupsTaggingApiErrorInvalidParameterException,
      resourceGroupsTaggingApiErrorThrottledException,
      resourceGroupsTaggingApiErrorInternalServiceException,
    ],
  }) as const;

/** Describes the status of the StartReportCreation operation. */
export const makeDescribeReportCreation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsTaggingApiService)(
      describeReportCreationOperation(),
    ),
  );

/** Returns a table that shows counts of resources that are noncompliant with their tag policies. This call returns one page. Use getComplianceSummaryPages to read subsequent pages. */
export const makeGetComplianceSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsTaggingApiService)(
      getComplianceSummaryOperation(),
    ),
  );

/** Returns all the tagged or previously tagged resources that are located in the specified Amazon Web Services Region for the account. This call returns one page. Use getResourcesPages to read subsequent pages. */
export const makeGetResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsTaggingApiService)(getResourcesOperation()),
  );

/** Returns all tag keys currently in use in the specified Amazon Web Services Region for the calling account. This call returns one page. Use getTagKeysPages to read subsequent pages. */
export const makeGetTagKeys = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsTaggingApiService)(getTagKeysOperation()),
  );

/** Returns all tag values for the specified key that are used in the specified Amazon Web Services Region for the calling account. This call returns one page. Use getTagValuesPages to read subsequent pages. */
export const makeGetTagValues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsTaggingApiService)(getTagValuesOperation()),
  );

/** Lists the required tags for supported resource types in an Amazon Web Services account. This call returns one page. Use listRequiredTagsPages to read subsequent pages. */
export const makeListRequiredTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsTaggingApiService)(
      listRequiredTagsOperation(),
    ),
  );

/** Generates a report that lists all tagged resources in the accounts across your organization and tells whether each resource is compliant with the effective tag policy. Compliance data is refreshed daily. The report is generated asynchronously. Success means AWS accepted the request. */
export const makeStartReportCreation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsTaggingApiService)(
      startReportCreationOperation(),
    ),
  );

/** Applies one or more tags to the specified resources. Note the following: */
export const makeTagResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsTaggingApiService)(tagResourcesOperation()),
  );

/** Removes the specified tags from the specified resources. When you specify a tag key, the action removes both that key and its associated value. The operation succeeds even if you attempt to remove tags from a resource that were already removed. Note the following: */
export const makeUntagResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceGroupsTaggingApiService)(
      untagResourcesOperation(),
    ),
  );

/** The makeResourceGroupsTaggingAPIClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeResourceGroupsTaggingAPIClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(resourceGroupsTaggingApiService);
    const bindOperationPages = aws.bindOperationPages(
      resourceGroupsTaggingApiService,
    );
    const getComplianceSummaryOperationDefinition =
      getComplianceSummaryOperation();
    const getResourcesOperationDefinition = getResourcesOperation();
    const getTagKeysOperationDefinition = getTagKeysOperation();
    const getTagValuesOperationDefinition = getTagValuesOperation();
    const listRequiredTagsOperationDefinition = listRequiredTagsOperation();
    return {
      /** Describes the status of the StartReportCreation operation. */
      describeReportCreation: bindOperation(describeReportCreationOperation()),
      /** Returns a table that shows counts of resources that are noncompliant with their tag policies. This call returns one page. Use getComplianceSummaryPages to read subsequent pages. */
      getComplianceSummary: bindOperation(
        getComplianceSummaryOperationDefinition,
      ),
      /** Returns all the tagged or previously tagged resources that are located in the specified Amazon Web Services Region for the account. This call returns one page. Use getResourcesPages to read subsequent pages. */
      getResources: bindOperation(getResourcesOperationDefinition),
      /** Returns all tag keys currently in use in the specified Amazon Web Services Region for the calling account. This call returns one page. Use getTagKeysPages to read subsequent pages. */
      getTagKeys: bindOperation(getTagKeysOperationDefinition),
      /** Returns all tag values for the specified key that are used in the specified Amazon Web Services Region for the calling account. This call returns one page. Use getTagValuesPages to read subsequent pages. */
      getTagValues: bindOperation(getTagValuesOperationDefinition),
      /** Lists the required tags for supported resource types in an Amazon Web Services account. This call returns one page. Use listRequiredTagsPages to read subsequent pages. */
      listRequiredTags: bindOperation(listRequiredTagsOperationDefinition),
      /** Generates a report that lists all tagged resources in the accounts across your organization and tells whether each resource is compliant with the effective tag policy. Compliance data is refreshed daily. The report is generated asynchronously. Success means AWS accepted the request. */
      startReportCreation: bindOperation(startReportCreationOperation()),
      /** Applies one or more tags to the specified resources. Note the following: */
      tagResources: bindOperation(tagResourcesOperation()),
      /** Removes the specified tags from the specified resources. When you specify a tag key, the action removes both that key and its associated value. The operation succeeds even if you attempt to remove tags from a resource that were already removed. Note the following: */
      untagResources: bindOperation(untagResourcesOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getComplianceSummaryPages: bindOperationPages(
        getComplianceSummaryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getResourcesPages: bindOperationPages(getResourcesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getTagKeysPages: bindOperationPages(getTagKeysOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getTagValuesPages: bindOperationPages(getTagValuesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRequiredTagsPages: bindOperationPages(
        listRequiredTagsOperationDefinition,
      ),
    };
  },
);
