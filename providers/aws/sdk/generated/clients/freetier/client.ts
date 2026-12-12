import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  GetAccountActivityRequest as Schemas_GetAccountActivityRequest,
  GetAccountActivityResponse as Schemas_GetAccountActivityResponse,
  GetAccountPlanStateRequest as Schemas_GetAccountPlanStateRequest,
  GetAccountPlanStateResponse as Schemas_GetAccountPlanStateResponse,
  GetFreeTierUsageRequest as Schemas_GetFreeTierUsageRequest,
  GetFreeTierUsageResponse as Schemas_GetFreeTierUsageResponse,
  InternalServerException as Schemas_InternalServerException,
  ListAccountActivitiesRequest as Schemas_ListAccountActivitiesRequest,
  ListAccountActivitiesResponse as Schemas_ListAccountActivitiesResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ThrottlingException as Schemas_ThrottlingException,
  UpgradeAccountPlanRequest as Schemas_UpgradeAccountPlanRequest,
  UpgradeAccountPlanResponse as Schemas_UpgradeAccountPlanResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const freeTierService: AwsServiceDefinition = {
  service: "com.amazonaws.freetier#AWSFreeTierService",
  version: "2023-09-07",
  protocol: "awsJson1_0",
  signingName: "freetier",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://freetier.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "aws-us-gov"],
        url: "https://freetier.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://freetier.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-cn-global"],
        url: "https://freetier.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["aws-iso"],
        url: "https://freetier.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://freetier.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://freetier.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://freetier.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://freetier-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://freetier-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://freetier-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://freetier-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://freetier-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://freetier-fips.{region}.api.amazonwebservices.eu",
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

const freeTierErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const freeTierErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const freeTierErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const freeTierErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const freeTierErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const getAccountActivityOperation = () =>
  ({
    name: "GetAccountActivity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFreeTierService.GetAccountActivity",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAccountActivityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAccountActivityRequest,
    output: Schemas_GetAccountActivityResponse,
    errors: [
      freeTierErrorValidationException,
      freeTierErrorResourceNotFoundException,
      freeTierErrorThrottlingException,
      freeTierErrorInternalServerException,
    ],
  }) as const;

const getAccountPlanStateOperation = () =>
  ({
    name: "GetAccountPlanState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFreeTierService.GetAccountPlanState",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAccountPlanStateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAccountPlanStateRequest,
    output: Schemas_GetAccountPlanStateResponse,
    errors: [
      freeTierErrorValidationException,
      freeTierErrorAccessDeniedException,
      freeTierErrorResourceNotFoundException,
      freeTierErrorThrottlingException,
      freeTierErrorInternalServerException,
    ],
  }) as const;

const getFreeTierUsageOperation = () =>
  ({
    name: "GetFreeTierUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFreeTierService.GetFreeTierUsage",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetFreeTierUsageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetFreeTierUsageRequest,
    output: Schemas_GetFreeTierUsageResponse,
    errors: [
      freeTierErrorValidationException,
      freeTierErrorThrottlingException,
      freeTierErrorInternalServerException,
    ],
  }) as const;

const listAccountActivitiesOperation = () =>
  ({
    name: "ListAccountActivities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFreeTierService.ListAccountActivities",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAccountActivitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAccountActivitiesRequest,
    output: Schemas_ListAccountActivitiesResponse,
    errors: [
      freeTierErrorValidationException,
      freeTierErrorThrottlingException,
      freeTierErrorInternalServerException,
    ],
  }) as const;

const upgradeAccountPlanOperation = () =>
  ({
    name: "UpgradeAccountPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSFreeTierService.UpgradeAccountPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpgradeAccountPlanRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpgradeAccountPlanRequest,
    output: Schemas_UpgradeAccountPlanResponse,
    errors: [
      freeTierErrorValidationException,
      freeTierErrorAccessDeniedException,
      freeTierErrorResourceNotFoundException,
      freeTierErrorThrottlingException,
      freeTierErrorInternalServerException,
    ],
  }) as const;

/** Returns a specific activity record that is available to the customer. */
export const makeGetAccountActivity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(freeTierService)(getAccountActivityOperation()),
  );

/** This returns all of the information related to the state of the account plan related to Free Tier. */
export const makeGetAccountPlanState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(freeTierService)(getAccountPlanStateOperation()),
  );

/** Returns a list of all Free Tier usage objects that match your filters. This call returns one page. Use getFreeTierUsagePages to read subsequent pages. */
export const makeGetFreeTierUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(freeTierService)(getFreeTierUsageOperation()),
  );

/** Returns a list of activities that are available. This operation supports pagination and filtering by status. This call returns one page. Use listAccountActivitiesPages to read subsequent pages. */
export const makeListAccountActivities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(freeTierService)(listAccountActivitiesOperation()),
  );

/** The account plan type for the Amazon Web Services account. */
export const makeUpgradeAccountPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(freeTierService)(upgradeAccountPlanOperation()),
  );

/** The makeFreeTierClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeFreeTierClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(freeTierService);
    const bindOperationPages = aws.bindOperationPages(freeTierService);
    const getFreeTierUsageOperationDefinition = getFreeTierUsageOperation();
    const listAccountActivitiesOperationDefinition =
      listAccountActivitiesOperation();
    return {
      /** Returns a specific activity record that is available to the customer. */
      getAccountActivity: bindOperation(getAccountActivityOperation()),
      /** This returns all of the information related to the state of the account plan related to Free Tier. */
      getAccountPlanState: bindOperation(getAccountPlanStateOperation()),
      /** Returns a list of all Free Tier usage objects that match your filters. This call returns one page. Use getFreeTierUsagePages to read subsequent pages. */
      getFreeTierUsage: bindOperation(getFreeTierUsageOperationDefinition),
      /** Returns a list of activities that are available. This operation supports pagination and filtering by status. This call returns one page. Use listAccountActivitiesPages to read subsequent pages. */
      listAccountActivities: bindOperation(
        listAccountActivitiesOperationDefinition,
      ),
      /** The account plan type for the Amazon Web Services account. */
      upgradeAccountPlan: bindOperation(upgradeAccountPlanOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFreeTierUsagePages: bindOperationPages(
        getFreeTierUsageOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountActivitiesPages: bindOperationPages(
        listAccountActivitiesOperationDefinition,
      ),
    };
  },
);
