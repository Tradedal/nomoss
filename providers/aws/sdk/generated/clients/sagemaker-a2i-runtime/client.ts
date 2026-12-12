import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  ConflictException as Schemas_ConflictException,
  DeleteHumanLoopRequest as Schemas_DeleteHumanLoopRequest,
  DescribeHumanLoopRequest as Schemas_DescribeHumanLoopRequest,
  DescribeHumanLoopResponseContent as Schemas_DescribeHumanLoopResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListHumanLoopsRequest as Schemas_ListHumanLoopsRequest,
  ListHumanLoopsResponseContent as Schemas_ListHumanLoopsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartHumanLoopRequest as Schemas_StartHumanLoopRequest,
  StartHumanLoopResponseContent as Schemas_StartHumanLoopResponseContent,
  StopHumanLoopRequest as Schemas_StopHumanLoopRequest,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const sageMakerA2IRuntimeService: AwsServiceDefinition = {
  service: "com.amazonaws.sagemakera2iruntime#AmazonSageMakerA2IRuntime",
  version: "2019-11-07",
  protocol: "restJson1",
  signingName: "sagemaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://a2i-runtime.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://a2i-runtime.sagemaker.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://a2i-runtime.sagemaker.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://a2i-runtime.sagemaker.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://a2i-runtime.sagemaker.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://a2i-runtime.sagemaker.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://a2i-runtime.sagemaker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://a2i-runtime.sagemaker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://a2i-runtime.sagemaker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://a2i-runtime.sagemaker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://a2i-runtime.sagemaker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://a2i-runtime.sagemaker.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://a2i-runtime.sagemaker-fips.{region}.api.amazonwebservices.eu",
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

const sageMakerA2IRuntimeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const sageMakerA2IRuntimeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const sageMakerA2IRuntimeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const sageMakerA2IRuntimeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const sageMakerA2IRuntimeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const sageMakerA2IRuntimeErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const deleteHumanLoopOperation = () =>
  ({
    name: "DeleteHumanLoop",
    method: "DELETE",
    path: "/human-loops/:HumanLoopName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteHumanLoopRequest.mapFields(
        FxStruct_pick(["HumanLoopName"]),
      ),
    },
    input: Schemas_DeleteHumanLoopRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      sageMakerA2IRuntimeErrorInternalServerException,
      sageMakerA2IRuntimeErrorResourceNotFoundException,
      sageMakerA2IRuntimeErrorThrottlingException,
      sageMakerA2IRuntimeErrorValidationException,
    ],
  }) as const;

const describeHumanLoopOperation = () =>
  ({
    name: "DescribeHumanLoop",
    method: "GET",
    path: "/human-loops/:HumanLoopName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeHumanLoopRequest.mapFields(
        FxStruct_pick(["HumanLoopName"]),
      ),
    },
    input: Schemas_DescribeHumanLoopRequest,
    output: Schemas_DescribeHumanLoopResponseContent,
    errors: [
      sageMakerA2IRuntimeErrorInternalServerException,
      sageMakerA2IRuntimeErrorResourceNotFoundException,
      sageMakerA2IRuntimeErrorThrottlingException,
      sageMakerA2IRuntimeErrorValidationException,
    ],
  }) as const;

const listHumanLoopsOperation = () =>
  ({
    name: "ListHumanLoops",
    method: "GET",
    path: "/human-loops",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListHumanLoopsRequest.mapFields(
        FxStruct_pick([
          "FlowDefinitionArn",
          "CreationTimeBefore",
          "NextToken",
          "MaxResults",
          "SortOrder",
          "CreationTimeAfter",
        ]),
      ),
    },
    input: Schemas_ListHumanLoopsRequest,
    output: Schemas_ListHumanLoopsResponseContent,
    errors: [
      sageMakerA2IRuntimeErrorInternalServerException,
      sageMakerA2IRuntimeErrorResourceNotFoundException,
      sageMakerA2IRuntimeErrorThrottlingException,
      sageMakerA2IRuntimeErrorValidationException,
    ],
  }) as const;

const startHumanLoopOperation = () =>
  ({
    name: "StartHumanLoop",
    method: "POST",
    path: "/human-loops",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartHumanLoopRequest.mapFields(
        FxStruct_pick([
          "HumanLoopName",
          "FlowDefinitionArn",
          "HumanLoopInput",
          "DataAttributes",
        ]),
      ),
    },
    input: Schemas_StartHumanLoopRequest,
    output: Schemas_StartHumanLoopResponseContent,
    errors: [
      sageMakerA2IRuntimeErrorConflictException,
      sageMakerA2IRuntimeErrorInternalServerException,
      sageMakerA2IRuntimeErrorServiceQuotaExceededException,
      sageMakerA2IRuntimeErrorThrottlingException,
      sageMakerA2IRuntimeErrorValidationException,
    ],
  }) as const;

const stopHumanLoopOperation = () =>
  ({
    name: "StopHumanLoop",
    method: "POST",
    path: "/human-loops/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopHumanLoopRequest.mapFields(
        FxStruct_pick(["HumanLoopName"]),
      ),
    },
    input: Schemas_StopHumanLoopRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      sageMakerA2IRuntimeErrorInternalServerException,
      sageMakerA2IRuntimeErrorResourceNotFoundException,
      sageMakerA2IRuntimeErrorThrottlingException,
      sageMakerA2IRuntimeErrorValidationException,
    ],
  }) as const;

/** Deletes the specified human loop for a flow definition. Success means AWS accepted the request. */
export const makeDeleteHumanLoop = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerA2IRuntimeService)(deleteHumanLoopOperation()),
  );

/** Returns information about the specified human loop. If the human loop was deleted, this operation will return a ResourceNotFoundException error. */
export const makeDescribeHumanLoop = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerA2IRuntimeService)(describeHumanLoopOperation()),
  );

/** Returns information about human loops, given the specified parameters. If a human loop was deleted, it will not be included. This call returns one page. Use listHumanLoopsPages to read subsequent pages. */
export const makeListHumanLoops = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerA2IRuntimeService)(listHumanLoopsOperation()),
  );

/** Starts a human loop, provided that at least one activation condition is met. */
export const makeStartHumanLoop = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerA2IRuntimeService)(startHumanLoopOperation()),
  );

/** Stops the specified human loop. Success means AWS accepted the request. */
export const makeStopHumanLoop = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerA2IRuntimeService)(stopHumanLoopOperation()),
  );

/** The makeSageMakerA2IRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSageMakerA2IRuntimeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(sageMakerA2IRuntimeService);
    const bindOperationPages = aws.bindOperationPages(
      sageMakerA2IRuntimeService,
    );
    const listHumanLoopsOperationDefinition = listHumanLoopsOperation();
    return {
      /** Deletes the specified human loop for a flow definition. Success means AWS accepted the request. */
      deleteHumanLoop: bindOperation(deleteHumanLoopOperation()),
      /** Returns information about the specified human loop. If the human loop was deleted, this operation will return a ResourceNotFoundException error. */
      describeHumanLoop: bindOperation(describeHumanLoopOperation()),
      /** Returns information about human loops, given the specified parameters. If a human loop was deleted, it will not be included. This call returns one page. Use listHumanLoopsPages to read subsequent pages. */
      listHumanLoops: bindOperation(listHumanLoopsOperationDefinition),
      /** Starts a human loop, provided that at least one activation condition is met. */
      startHumanLoop: bindOperation(startHumanLoopOperation()),
      /** Stops the specified human loop. Success means AWS accepted the request. */
      stopHumanLoop: bindOperation(stopHumanLoopOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHumanLoopsPages: bindOperationPages(
        listHumanLoopsOperationDefinition,
      ),
    };
  },
);
