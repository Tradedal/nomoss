import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  CreateHomeRegionControlRequest as Schemas_CreateHomeRegionControlRequest,
  CreateHomeRegionControlResult as Schemas_CreateHomeRegionControlResult,
  DeleteHomeRegionControlRequest as Schemas_DeleteHomeRegionControlRequest,
  DescribeHomeRegionControlsRequest as Schemas_DescribeHomeRegionControlsRequest,
  DescribeHomeRegionControlsResult as Schemas_DescribeHomeRegionControlsResult,
  DryRunOperation as Schemas_DryRunOperation,
  GetHomeRegionRequest as Schemas_GetHomeRegionRequest,
  GetHomeRegionResult as Schemas_GetHomeRegionResult,
  InternalServerError as Schemas_InternalServerError,
  InvalidInputException as Schemas_InvalidInputException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  ThrottlingException as Schemas_ThrottlingException,
} from "./schemas.js";

export const migrationHubConfigService: AwsServiceDefinition = {
  service:
    "com.amazonaws.migrationhubconfig#AWSMigrationHubMultiAccountService",
  version: "2019-06-30",
  protocol: "awsJson1_1",
  signingName: "mgh",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-config.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-config.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-config.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-config.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-config.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-config.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-config-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-config-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-config-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-config-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-config-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-config-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-config.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-config.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-config.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-config.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-config.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-config.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-config-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-config-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-config-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-config-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-config-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-config-fips.{region}.api.amazonwebservices.eu",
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

const migrationHubConfigErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const migrationHubConfigErrorDryRunOperation = {
  name: "DryRunOperation",
  retryable: null,
  schema: Schemas_DryRunOperation,
};

const migrationHubConfigErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const migrationHubConfigErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const migrationHubConfigErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas_InternalServerError,
};

const migrationHubConfigErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const createHomeRegionControlOperation = () =>
  ({
    name: "CreateHomeRegionControl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMigrationHubMultiAccountService.CreateHomeRegionControl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateHomeRegionControlRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateHomeRegionControlRequest,
    output: Schemas_CreateHomeRegionControlResult,
    errors: [
      migrationHubConfigErrorAccessDeniedException,
      migrationHubConfigErrorDryRunOperation,
      migrationHubConfigErrorInvalidInputException,
      migrationHubConfigErrorThrottlingException,
      migrationHubConfigErrorInternalServerError,
      migrationHubConfigErrorServiceUnavailableException,
    ],
  }) as const;

const deleteHomeRegionControlOperation = () =>
  ({
    name: "DeleteHomeRegionControl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMigrationHubMultiAccountService.DeleteHomeRegionControl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteHomeRegionControlRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteHomeRegionControlRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubConfigErrorAccessDeniedException,
      migrationHubConfigErrorInvalidInputException,
      migrationHubConfigErrorThrottlingException,
      migrationHubConfigErrorInternalServerError,
      migrationHubConfigErrorServiceUnavailableException,
    ],
  }) as const;

const describeHomeRegionControlsOperation = () =>
  ({
    name: "DescribeHomeRegionControls",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMigrationHubMultiAccountService.DescribeHomeRegionControls",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeHomeRegionControlsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeHomeRegionControlsRequest,
    output: Schemas_DescribeHomeRegionControlsResult,
    errors: [
      migrationHubConfigErrorAccessDeniedException,
      migrationHubConfigErrorInvalidInputException,
      migrationHubConfigErrorThrottlingException,
      migrationHubConfigErrorInternalServerError,
      migrationHubConfigErrorServiceUnavailableException,
    ],
  }) as const;

const getHomeRegionOperation = () =>
  ({
    name: "GetHomeRegion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHubMultiAccountService.GetHomeRegion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetHomeRegionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetHomeRegionRequest,
    output: Schemas_GetHomeRegionResult,
    errors: [
      migrationHubConfigErrorAccessDeniedException,
      migrationHubConfigErrorInvalidInputException,
      migrationHubConfigErrorThrottlingException,
      migrationHubConfigErrorInternalServerError,
      migrationHubConfigErrorServiceUnavailableException,
    ],
  }) as const;

/** This API sets up the home region for the calling account only. */
export const makeCreateHomeRegionControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubConfigService)(
      createHomeRegionControlOperation(),
    ),
  );

/** This operation deletes the home region configuration for the calling account. The operation does not delete discovery or migration tracking data in the home region. Success means AWS accepted the request. */
export const makeDeleteHomeRegionControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubConfigService)(
      deleteHomeRegionControlOperation(),
    ),
  );

/** This API permits filtering on the ControlId and HomeRegion fields. This call returns one page. Use describeHomeRegionControlsPages to read subsequent pages. */
export const makeDescribeHomeRegionControls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubConfigService)(
      describeHomeRegionControlsOperation(),
    ),
  );

/** Returns the calling account’s home region, if configured. This API is used by other AWS services to determine the regional endpoint for calling AWS Application Discovery Service and Migration Hub. You must call GetHomeRegion at least once before you call any other AWS Application Discovery Service and AWS Migration Hub APIs, to obtain the account's Migration Hub home region. */
export const makeGetHomeRegion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubConfigService)(getHomeRegionOperation()),
  );

/** The makeMigrationHubConfigClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMigrationHubConfigClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(migrationHubConfigService);
    const bindOperationPages = aws.bindOperationPages(
      migrationHubConfigService,
    );
    const describeHomeRegionControlsOperationDefinition =
      describeHomeRegionControlsOperation();
    return {
      /** This API sets up the home region for the calling account only. */
      createHomeRegionControl: bindOperation(
        createHomeRegionControlOperation(),
      ),
      /** This operation deletes the home region configuration for the calling account. The operation does not delete discovery or migration tracking data in the home region. Success means AWS accepted the request. */
      deleteHomeRegionControl: bindOperation(
        deleteHomeRegionControlOperation(),
      ),
      /** This API permits filtering on the ControlId and HomeRegion fields. This call returns one page. Use describeHomeRegionControlsPages to read subsequent pages. */
      describeHomeRegionControls: bindOperation(
        describeHomeRegionControlsOperationDefinition,
      ),
      /** Returns the calling account’s home region, if configured. This API is used by other AWS services to determine the regional endpoint for calling AWS Application Discovery Service and Migration Hub. You must call GetHomeRegion at least once before you call any other AWS Application Discovery Service and AWS Migration Hub APIs, to obtain the account's Migration Hub home region. */
      getHomeRegion: bindOperation(getHomeRegionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeHomeRegionControlsPages: bindOperationPages(
        describeHomeRegionControlsOperationDefinition,
      ),
    };
  },
);
