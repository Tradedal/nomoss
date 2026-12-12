import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  BatchGetMetricsRequest as Schemas_BatchGetMetricsRequest,
  BatchGetMetricsResponseContent as Schemas_BatchGetMetricsResponseContent,
  BatchPutMetricsRequest as Schemas_BatchPutMetricsRequest,
  BatchPutMetricsResponseContent as Schemas_BatchPutMetricsResponseContent,
} from "./schemas.js";

export const sageMakerMetricsService: AwsServiceDefinition = {
  service: "com.amazonaws.sagemakermetrics#SageMakerMetricsService",
  version: "2022-09-30",
  protocol: "restJson1",
  signingName: "sagemaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://metrics.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://metrics.sagemaker.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://metrics.sagemaker.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://metrics.sagemaker.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://metrics.sagemaker.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://metrics.sagemaker.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://metrics-fips.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://metrics.sagemaker-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://metrics.sagemaker-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://metrics.sagemaker-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://metrics.sagemaker-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://metrics.sagemaker-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://metrics.sagemaker-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://metrics.sagemaker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://metrics.sagemaker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://metrics.sagemaker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://metrics.sagemaker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://metrics.sagemaker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://metrics.sagemaker.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://metrics.sagemaker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://metrics.sagemaker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://metrics.sagemaker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://metrics.sagemaker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://metrics.sagemaker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://metrics.sagemaker-fips.{region}.api.amazonwebservices.eu",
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

const batchGetMetricsOperation = () =>
  ({
    name: "BatchGetMetrics",
    method: "POST",
    path: "/BatchGetMetrics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetMetricsRequest.mapFields(
        FxStruct_pick(["MetricQueries"]),
      ),
    },
    input: Schemas_BatchGetMetricsRequest,
    output: Schemas_BatchGetMetricsResponseContent,
    errors: [],
  }) as const;

const batchPutMetricsOperation = () =>
  ({
    name: "BatchPutMetrics",
    method: "PUT",
    path: "/BatchPutMetrics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchPutMetricsRequest.mapFields(
        FxStruct_pick(["TrialComponentName", "MetricData"]),
      ),
    },
    input: Schemas_BatchPutMetricsRequest,
    output: Schemas_BatchPutMetricsResponseContent,
    errors: [],
  }) as const;

/** Used to retrieve training metrics from SageMaker. */
export const makeBatchGetMetrics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(sageMakerMetricsService)(batchGetMetricsOperation()),
  );

/** Used to ingest training metrics into SageMaker. These metrics can be visualized in SageMaker Studio. */
export const makeBatchPutMetrics = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(sageMakerMetricsService)(batchPutMetricsOperation()),
  );

/** The makeSageMakerMetricsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSageMakerMetricsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(sageMakerMetricsService);
    return {
      /** Used to retrieve training metrics from SageMaker. */
      batchGetMetrics: bindOperation(batchGetMetricsOperation()),
      /** Used to ingest training metrics into SageMaker. These metrics can be visualized in SageMaker Studio. */
      batchPutMetrics: bindOperation(batchPutMetricsOperation()),
    };
  },
);
