import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  InternalServerException as Schemas_InternalServerException,
  ScanSbomRequest as Schemas_ScanSbomRequest,
  ScanSbomResponseContent as Schemas_ScanSbomResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const inspectorScanService: AwsServiceDefinition = {
  service: "com.amazonaws.inspectorscan#InspectorScan",
  version: "2023-08-08",
  protocol: "restJson1",
  signingName: "inspector-scan",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector-scan.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector-scan.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector-scan.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector-scan.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector-scan.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector-scan.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector-scan-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector-scan-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector-scan-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector-scan-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector-scan-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector-scan-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector-scan.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector-scan.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector-scan.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector-scan.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector-scan.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector-scan.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector-scan-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector-scan-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector-scan-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector-scan-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector-scan-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector-scan-fips.{region}.api.amazonwebservices.eu",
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

const inspectorScanErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const inspectorScanErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const inspectorScanErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const inspectorScanErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const scanSbomOperation = () =>
  ({
    name: "ScanSbom",
    method: "POST",
    path: "/scan/sbom",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ScanSbomRequest.mapFields(
        FxStruct_pick(["sbom", "outputFormat"]),
      ),
    },
    input: Schemas_ScanSbomRequest,
    output: Schemas_ScanSbomResponseContent,
    errors: [
      inspectorScanErrorAccessDeniedException,
      inspectorScanErrorInternalServerException,
      inspectorScanErrorThrottlingException,
      inspectorScanErrorValidationException,
    ],
  }) as const;

/** Scans a provided CycloneDX 1.5 SBOM and reports on any vulnerabilities discovered in that SBOM. You can generate compatible SBOMs for your resources using the Amazon Inspector SBOM generator. */
export const makeScanSbom = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(inspectorScanService)(scanSbomOperation()),
  );

/** The makeInspectorScanClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeInspectorScanClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(inspectorScanService);
    return {
      /** Scans a provided CycloneDX 1.5 SBOM and reports on any vulnerabilities discovered in that SBOM. You can generate compatible SBOMs for your resources using the Amazon Inspector SBOM generator. */
      scanSbom: bindOperation(scanSbomOperation()),
    };
  },
);
