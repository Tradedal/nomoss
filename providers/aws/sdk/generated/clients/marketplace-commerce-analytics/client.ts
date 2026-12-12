import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  GenerateDataSetRequest as Schemas_GenerateDataSetRequest,
  GenerateDataSetResult as Schemas_GenerateDataSetResult,
  MarketplaceCommerceAnalyticsException as Schemas_MarketplaceCommerceAnalyticsException,
  StartSupportDataExportRequest as Schemas_StartSupportDataExportRequest,
  StartSupportDataExportResult as Schemas_StartSupportDataExportResult,
} from "./schemas.js";

export const marketplaceCommerceAnalyticsService: AwsServiceDefinition = {
  service:
    "com.amazonaws.marketplacecommerceanalytics#MarketplaceCommerceAnalytics20150701",
  version: "2015-07-01",
  protocol: "awsJson1_1",
  signingName: "marketplacecommerceanalytics",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://marketplacecommerceanalytics.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://marketplacecommerceanalytics.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://marketplacecommerceanalytics.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://marketplacecommerceanalytics.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://marketplacecommerceanalytics.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://marketplacecommerceanalytics.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://marketplacecommerceanalytics-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://marketplacecommerceanalytics-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://marketplacecommerceanalytics-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://marketplacecommerceanalytics-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://marketplacecommerceanalytics-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://marketplacecommerceanalytics-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://marketplacecommerceanalytics.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://marketplacecommerceanalytics.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://marketplacecommerceanalytics.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://marketplacecommerceanalytics.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://marketplacecommerceanalytics.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://marketplacecommerceanalytics.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://marketplacecommerceanalytics-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://marketplacecommerceanalytics-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://marketplacecommerceanalytics-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://marketplacecommerceanalytics-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://marketplacecommerceanalytics-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://marketplacecommerceanalytics-fips.{region}.api.amazonwebservices.eu",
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

const marketplaceCommerceAnalyticsErrorMarketplaceCommerceAnalyticsException = {
  name: "MarketplaceCommerceAnalyticsException",
  retryable: null,
  schema: Schemas_MarketplaceCommerceAnalyticsException,
};

const generateDataSetOperation = () =>
  ({
    name: "GenerateDataSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MarketplaceCommerceAnalytics20150701.GenerateDataSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GenerateDataSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GenerateDataSetRequest,
    output: Schemas_GenerateDataSetResult,
    errors: [
      marketplaceCommerceAnalyticsErrorMarketplaceCommerceAnalyticsException,
    ],
  }) as const;

const startSupportDataExportOperation = () =>
  ({
    name: "StartSupportDataExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "MarketplaceCommerceAnalytics20150701.StartSupportDataExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartSupportDataExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartSupportDataExportRequest,
    output: Schemas_StartSupportDataExportResult,
    errors: [
      marketplaceCommerceAnalyticsErrorMarketplaceCommerceAnalyticsException,
    ],
  }) as const;

/** Given a data set type and data set publication date, asynchronously publishes the requested data set to the specified S3 bucket and notifies the specified SNS topic once the data is available. Returns a unique request identifier that can be used to correlate requests with notifications from the SNS topic. Data sets will be published in comma-separated values (CSV) format with the file name {data_set_type}_YYYY-MM-DD.csv. If a file with the same name already exists (e.g. if the same data set is requested twice), the original file will be overwritten by the new file. Requires a Role with an attached permissions policy providing Allow permissions for the following actions: s3:PutObject, s3:GetBucketLocation, sns:GetTopicAttributes, sns:Publish, iam:GetRolePolicy. */
export const makeGenerateDataSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceCommerceAnalyticsService)(
      generateDataSetOperation(),
    ),
  );

/** This target has been deprecated. Given a data set type and a from date, asynchronously publishes the requested customer support data to the specified S3 bucket and notifies the specified SNS topic once the data is available. Returns a unique request identifier that can be used to correlate requests with notifications from the SNS topic. Data sets will be published in comma-separated values (CSV) format with the file name {data_set_type}_YYYY-MM-DD'T'HH-mm-ss'Z'.csv. If a file with the same name already exists (e.g. if the same data set is requested twice), the original file will be overwritten by the new file. Requires a Role with an attached permissions policy providing Allow permissions for the following actions: s3:PutObject, s3:GetBucketLocation, sns:GetTopicAttributes, sns:Publish, iam:GetRolePolicy. */
export const makeStartSupportDataExport = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceCommerceAnalyticsService)(
      startSupportDataExportOperation(),
    ),
  );

/** The makeMarketplaceCommerceAnalyticsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceCommerceAnalyticsClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(
      marketplaceCommerceAnalyticsService,
    );
    return {
      /** Given a data set type and data set publication date, asynchronously publishes the requested data set to the specified S3 bucket and notifies the specified SNS topic once the data is available. Returns a unique request identifier that can be used to correlate requests with notifications from the SNS topic. Data sets will be published in comma-separated values (CSV) format with the file name {data_set_type}_YYYY-MM-DD.csv. If a file with the same name already exists (e.g. if the same data set is requested twice), the original file will be overwritten by the new file. Requires a Role with an attached permissions policy providing Allow permissions for the following actions: s3:PutObject, s3:GetBucketLocation, sns:GetTopicAttributes, sns:Publish, iam:GetRolePolicy. */
      generateDataSet: bindOperation(generateDataSetOperation()),
      /** This target has been deprecated. Given a data set type and a from date, asynchronously publishes the requested customer support data to the specified S3 bucket and notifies the specified SNS topic once the data is available. Returns a unique request identifier that can be used to correlate requests with notifications from the SNS topic. Data sets will be published in comma-separated values (CSV) format with the file name {data_set_type}_YYYY-MM-DD'T'HH-mm-ss'Z'.csv. If a file with the same name already exists (e.g. if the same data set is requested twice), the original file will be overwritten by the new file. Requires a Role with an attached permissions policy providing Allow permissions for the following actions: s3:PutObject, s3:GetBucketLocation, sns:GetTopicAttributes, sns:Publish, iam:GetRolePolicy. */
      startSupportDataExport: bindOperation(startSupportDataExportOperation()),
    };
  });
