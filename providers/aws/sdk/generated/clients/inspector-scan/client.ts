import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  InternalServerException,
  ScanSbomRequest,
  ScanSbomResponseContent,
  ThrottlingException,
  ValidationException,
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
  schema: AccessDeniedException,
};

const inspectorScanErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const inspectorScanErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const inspectorScanErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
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
      payload: ScanSbomRequest.mapFields(
        pick([
          "sbom",
          "truncated",
          "scanDuplicates",
          "useVendorAdvisories",
          "outputFormat",
        ]),
      ),
    },
    input: ScanSbomRequest,
    output: ScanSbomResponseContent,
    errors: [
      inspectorScanErrorAccessDeniedException,
      inspectorScanErrorInternalServerException,
      inspectorScanErrorThrottlingException,
      inspectorScanErrorValidationException,
    ],
  }) as const;

/** Scans a provided CycloneDX 1.5 SBOM and reports on any discovered vulnerabilities. You can generate compatible SBOMs for resources using the Amazon Inspector SBOM generator. */
export const makeScanSbom = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(inspectorScanService)(scanSbomOperation()),
  );

/** The makeInspectorScanClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeInspectorScanClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(inspectorScanService);
  return {
    /** Scans a provided CycloneDX 1.5 SBOM and reports on any discovered vulnerabilities. You can generate compatible SBOMs for resources using the Amazon Inspector SBOM generator. */
    scanSbom: bindOperation(scanSbomOperation()),
  };
});
