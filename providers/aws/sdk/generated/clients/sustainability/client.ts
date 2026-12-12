import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  GetEstimatedCarbonEmissionsDimensionValuesRequest as Schemas_GetEstimatedCarbonEmissionsDimensionValuesRequest,
  GetEstimatedCarbonEmissionsDimensionValuesResponseContent as Schemas_GetEstimatedCarbonEmissionsDimensionValuesResponseContent,
  GetEstimatedCarbonEmissionsRequest as Schemas_GetEstimatedCarbonEmissionsRequest,
  GetEstimatedCarbonEmissionsResponseContent as Schemas_GetEstimatedCarbonEmissionsResponseContent,
  GetEstimatedWaterAllocationDimensionValuesRequest as Schemas_GetEstimatedWaterAllocationDimensionValuesRequest,
  GetEstimatedWaterAllocationDimensionValuesResponseContent as Schemas_GetEstimatedWaterAllocationDimensionValuesResponseContent,
  GetEstimatedWaterAllocationRequest as Schemas_GetEstimatedWaterAllocationRequest,
  GetEstimatedWaterAllocationResponseContent as Schemas_GetEstimatedWaterAllocationResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const sustainabilityService: AwsServiceDefinition = {
  service: "com.amazonaws.sustainability#AwsSustainabilityApiService",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "sustainability",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://api.sustainability.{region}.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-us-gov"],
        url: "https://sustainability.us-gov.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-cn"],
        url: "https://sustainability.global.api.amazonwebservices.com.cn",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso"],
        url: "https://sustainability.global.api.aws.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sustainability.global.api.aws.scloud",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sustainability.global.api.aws.hci.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-eusc"],
        url: "https://sustainability.global.api.amazonwebservices.eu",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://sustainability-fips.global.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-us-gov"],
        url: "https://sustainability-fips.us-gov.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-cn"],
        url: "https://sustainability-fips.global.api.amazonwebservices.com.cn",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso"],
        url: "https://sustainability-fips.global.api.aws.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sustainability-fips.global.api.aws.scloud",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sustainability-fips.global.api.aws.hci.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-eusc"],
        url: "https://sustainability-fips.global.api.amazonwebservices.eu",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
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
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
    ],
  },
};

const sustainabilityErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const sustainabilityErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const sustainabilityErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const sustainabilityErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const getEstimatedCarbonEmissionsOperation = () =>
  ({
    name: "GetEstimatedCarbonEmissions",
    method: "POST",
    path: "/v1/estimated-carbon-emissions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetEstimatedCarbonEmissionsRequest.mapFields(
        FxStruct_pick([
          "FilterBy",
          "EmissionsTypes",
          "GroupBy",
          "NextToken",
          "TimePeriod",
          "MaxResults",
          "Granularity",
          "GranularityConfiguration",
        ]),
      ),
    },
    input: Schemas_GetEstimatedCarbonEmissionsRequest,
    output: Schemas_GetEstimatedCarbonEmissionsResponseContent,
    errors: [
      sustainabilityErrorAccessDeniedException,
      sustainabilityErrorInternalServerException,
      sustainabilityErrorThrottlingException,
      sustainabilityErrorValidationException,
    ],
  }) as const;

const getEstimatedCarbonEmissionsDimensionValuesOperation = () =>
  ({
    name: "GetEstimatedCarbonEmissionsDimensionValues",
    method: "POST",
    path: "/v1/estimated-carbon-emissions-dimension-values",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_GetEstimatedCarbonEmissionsDimensionValuesRequest.mapFields(
          FxStruct_pick([
            "NextToken",
            "TimePeriod",
            "MaxResults",
            "Dimensions",
          ]),
        ),
    },
    input: Schemas_GetEstimatedCarbonEmissionsDimensionValuesRequest,
    output: Schemas_GetEstimatedCarbonEmissionsDimensionValuesResponseContent,
    errors: [
      sustainabilityErrorAccessDeniedException,
      sustainabilityErrorInternalServerException,
      sustainabilityErrorThrottlingException,
      sustainabilityErrorValidationException,
    ],
  }) as const;

const getEstimatedWaterAllocationOperation = () =>
  ({
    name: "GetEstimatedWaterAllocation",
    method: "POST",
    path: "/v1/estimated-water-allocation",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetEstimatedWaterAllocationRequest.mapFields(
        FxStruct_pick([
          "FilterBy",
          "AllocationTypes",
          "GroupBy",
          "NextToken",
          "TimePeriod",
          "MaxResults",
          "Granularity",
        ]),
      ),
    },
    input: Schemas_GetEstimatedWaterAllocationRequest,
    output: Schemas_GetEstimatedWaterAllocationResponseContent,
    errors: [
      sustainabilityErrorAccessDeniedException,
      sustainabilityErrorInternalServerException,
      sustainabilityErrorThrottlingException,
      sustainabilityErrorValidationException,
    ],
  }) as const;

const getEstimatedWaterAllocationDimensionValuesOperation = () =>
  ({
    name: "GetEstimatedWaterAllocationDimensionValues",
    method: "POST",
    path: "/v1/estimated-water-allocation-dimension-values",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_GetEstimatedWaterAllocationDimensionValuesRequest.mapFields(
          FxStruct_pick([
            "NextToken",
            "TimePeriod",
            "MaxResults",
            "Dimensions",
          ]),
        ),
    },
    input: Schemas_GetEstimatedWaterAllocationDimensionValuesRequest,
    output: Schemas_GetEstimatedWaterAllocationDimensionValuesResponseContent,
    errors: [
      sustainabilityErrorAccessDeniedException,
      sustainabilityErrorInternalServerException,
      sustainabilityErrorThrottlingException,
      sustainabilityErrorValidationException,
    ],
  }) as const;

/** Returns estimated carbon emission values based on customer grouping and filtering parameters. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use getEstimatedCarbonEmissionsPages to read subsequent pages. */
export const makeGetEstimatedCarbonEmissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sustainabilityService)(
      getEstimatedCarbonEmissionsOperation(),
    ),
  );

/** Returns the possible dimension values available for a customer's account. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use getEstimatedCarbonEmissionsDimensionValuesPages to read subsequent pages. */
export const makeGetEstimatedCarbonEmissionsDimensionValues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sustainabilityService)(
      getEstimatedCarbonEmissionsDimensionValuesOperation(),
    ),
  );

/** Returns estimated water allocation values based on customer grouping and filtering parameters. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use getEstimatedWaterAllocationPages to read subsequent pages. */
export const makeGetEstimatedWaterAllocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sustainabilityService)(
      getEstimatedWaterAllocationOperation(),
    ),
  );

/** Returns the possible dimension values available for a customer's account. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use getEstimatedWaterAllocationDimensionValuesPages to read subsequent pages. */
export const makeGetEstimatedWaterAllocationDimensionValues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sustainabilityService)(
      getEstimatedWaterAllocationDimensionValuesOperation(),
    ),
  );

/** The makeSustainabilityClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSustainabilityClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(sustainabilityService);
    const bindOperationPages = aws.bindOperationPages(sustainabilityService);
    const getEstimatedCarbonEmissionsOperationDefinition =
      getEstimatedCarbonEmissionsOperation();
    const getEstimatedCarbonEmissionsDimensionValuesOperationDefinition =
      getEstimatedCarbonEmissionsDimensionValuesOperation();
    const getEstimatedWaterAllocationOperationDefinition =
      getEstimatedWaterAllocationOperation();
    const getEstimatedWaterAllocationDimensionValuesOperationDefinition =
      getEstimatedWaterAllocationDimensionValuesOperation();
    return {
      /** Returns estimated carbon emission values based on customer grouping and filtering parameters. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use getEstimatedCarbonEmissionsPages to read subsequent pages. */
      getEstimatedCarbonEmissions: bindOperation(
        getEstimatedCarbonEmissionsOperationDefinition,
      ),
      /** Returns the possible dimension values available for a customer's account. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use getEstimatedCarbonEmissionsDimensionValuesPages to read subsequent pages. */
      getEstimatedCarbonEmissionsDimensionValues: bindOperation(
        getEstimatedCarbonEmissionsDimensionValuesOperationDefinition,
      ),
      /** Returns estimated water allocation values based on customer grouping and filtering parameters. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use getEstimatedWaterAllocationPages to read subsequent pages. */
      getEstimatedWaterAllocation: bindOperation(
        getEstimatedWaterAllocationOperationDefinition,
      ),
      /** Returns the possible dimension values available for a customer's account. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use getEstimatedWaterAllocationDimensionValuesPages to read subsequent pages. */
      getEstimatedWaterAllocationDimensionValues: bindOperation(
        getEstimatedWaterAllocationDimensionValuesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEstimatedCarbonEmissionsPages: bindOperationPages(
        getEstimatedCarbonEmissionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEstimatedCarbonEmissionsDimensionValuesPages: bindOperationPages(
        getEstimatedCarbonEmissionsDimensionValuesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEstimatedWaterAllocationPages: bindOperationPages(
        getEstimatedWaterAllocationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEstimatedWaterAllocationDimensionValuesPages: bindOperationPages(
        getEstimatedWaterAllocationDimensionValuesOperationDefinition,
      ),
    };
  },
);
