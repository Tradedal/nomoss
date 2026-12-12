import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  CertificateMismatchException as Schemas_CertificateMismatchException,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  CreateCertificateAuthorityAuditReportRequest as Schemas_CreateCertificateAuthorityAuditReportRequest,
  CreateCertificateAuthorityAuditReportResponse as Schemas_CreateCertificateAuthorityAuditReportResponse,
  CreateCertificateAuthorityRequest as Schemas_CreateCertificateAuthorityRequest,
  CreateCertificateAuthorityResponse as Schemas_CreateCertificateAuthorityResponse,
  CreatePermissionRequest as Schemas_CreatePermissionRequest,
  DeleteCertificateAuthorityRequest as Schemas_DeleteCertificateAuthorityRequest,
  DeletePermissionRequest as Schemas_DeletePermissionRequest,
  DeletePolicyRequest as Schemas_DeletePolicyRequest,
  DescribeCertificateAuthorityAuditReportRequest as Schemas_DescribeCertificateAuthorityAuditReportRequest,
  DescribeCertificateAuthorityAuditReportResponse as Schemas_DescribeCertificateAuthorityAuditReportResponse,
  DescribeCertificateAuthorityRequest as Schemas_DescribeCertificateAuthorityRequest,
  DescribeCertificateAuthorityResponse as Schemas_DescribeCertificateAuthorityResponse,
  GetCertificateAuthorityCertificateRequest as Schemas_GetCertificateAuthorityCertificateRequest,
  GetCertificateAuthorityCertificateResponse as Schemas_GetCertificateAuthorityCertificateResponse,
  GetCertificateAuthorityCsrRequest as Schemas_GetCertificateAuthorityCsrRequest,
  GetCertificateAuthorityCsrResponse as Schemas_GetCertificateAuthorityCsrResponse,
  GetCertificateRequest as Schemas_GetCertificateRequest,
  GetCertificateResponse as Schemas_GetCertificateResponse,
  GetPolicyRequest as Schemas_GetPolicyRequest,
  GetPolicyResponse as Schemas_GetPolicyResponse,
  ImportCertificateAuthorityCertificateRequest as Schemas_ImportCertificateAuthorityCertificateRequest,
  InvalidArgsException as Schemas_InvalidArgsException,
  InvalidArnException as Schemas_InvalidArnException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  InvalidPolicyException as Schemas_InvalidPolicyException,
  InvalidRequestException as Schemas_InvalidRequestException,
  InvalidStateException as Schemas_InvalidStateException,
  InvalidTagException as Schemas_InvalidTagException,
  IssueCertificateRequest as Schemas_IssueCertificateRequest,
  IssueCertificateResponse as Schemas_IssueCertificateResponse,
  LimitExceededException as Schemas_LimitExceededException,
  ListCertificateAuthoritiesRequest as Schemas_ListCertificateAuthoritiesRequest,
  ListCertificateAuthoritiesResponse as Schemas_ListCertificateAuthoritiesResponse,
  ListPermissionsRequest as Schemas_ListPermissionsRequest,
  ListPermissionsResponse as Schemas_ListPermissionsResponse,
  ListTagsRequest as Schemas_ListTagsRequest,
  ListTagsResponse as Schemas_ListTagsResponse,
  LockoutPreventedException as Schemas_LockoutPreventedException,
  MalformedCertificateException as Schemas_MalformedCertificateException,
  MalformedCSRException as Schemas_MalformedCSRException,
  PermissionAlreadyExistsException as Schemas_PermissionAlreadyExistsException,
  PutPolicyRequest as Schemas_PutPolicyRequest,
  RequestAlreadyProcessedException as Schemas_RequestAlreadyProcessedException,
  RequestFailedException as Schemas_RequestFailedException,
  RequestInProgressException as Schemas_RequestInProgressException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RestoreCertificateAuthorityRequest as Schemas_RestoreCertificateAuthorityRequest,
  RevokeCertificateRequest as Schemas_RevokeCertificateRequest,
  TagCertificateAuthorityRequest as Schemas_TagCertificateAuthorityRequest,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagCertificateAuthorityRequest as Schemas_UntagCertificateAuthorityRequest,
  UpdateCertificateAuthorityRequest as Schemas_UpdateCertificateAuthorityRequest,
} from "./schemas.js";

export const acmpcaService: AwsServiceDefinition = {
  service: "com.amazonaws.acmpca#ACMPrivateCA",
  version: "2017-08-22",
  protocol: "awsJson1_1",
  signingName: "acm-pca",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://acm-pca.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://acm-pca.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://acm-pca.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://acm-pca.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://acm-pca.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://acm-pca.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://acm-pca-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://acm-pca.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://acm-pca-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://acm-pca-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://acm-pca-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://acm-pca-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://acm-pca-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://acm-pca.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://acm-pca.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://acm-pca.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://acm-pca.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://acm-pca.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://acm-pca.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://acm-pca-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://acm-pca-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://acm-pca-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://acm-pca-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://acm-pca-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://acm-pca-fips.{region}.api.amazonwebservices.eu",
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

const acmpcaErrorInvalidArgsException = {
  name: "InvalidArgsException",
  retryable: null,
  schema: Schemas_InvalidArgsException,
};

const acmpcaErrorInvalidPolicyException = {
  name: "InvalidPolicyException",
  retryable: null,
  schema: Schemas_InvalidPolicyException,
};

const acmpcaErrorInvalidTagException = {
  name: "InvalidTagException",
  retryable: null,
  schema: Schemas_InvalidTagException,
};

const acmpcaErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const acmpcaErrorInvalidArnException = {
  name: "InvalidArnException",
  retryable: null,
  schema: Schemas_InvalidArnException,
};

const acmpcaErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: Schemas_InvalidStateException,
};

const acmpcaErrorRequestFailedException = {
  name: "RequestFailedException",
  retryable: null,
  schema: Schemas_RequestFailedException,
};

const acmpcaErrorRequestInProgressException = {
  name: "RequestInProgressException",
  retryable: null,
  schema: Schemas_RequestInProgressException,
};

const acmpcaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const acmpcaErrorPermissionAlreadyExistsException = {
  name: "PermissionAlreadyExistsException",
  retryable: null,
  schema: Schemas_PermissionAlreadyExistsException,
};

const acmpcaErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const acmpcaErrorLockoutPreventedException = {
  name: "LockoutPreventedException",
  retryable: null,
  schema: Schemas_LockoutPreventedException,
};

const acmpcaErrorCertificateMismatchException = {
  name: "CertificateMismatchException",
  retryable: null,
  schema: Schemas_CertificateMismatchException,
};

const acmpcaErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const acmpcaErrorMalformedCertificateException = {
  name: "MalformedCertificateException",
  retryable: null,
  schema: Schemas_MalformedCertificateException,
};

const acmpcaErrorMalformedCSRException = {
  name: "MalformedCSRException",
  retryable: null,
  schema: Schemas_MalformedCSRException,
};

const acmpcaErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const acmpcaErrorRequestAlreadyProcessedException = {
  name: "RequestAlreadyProcessedException",
  retryable: null,
  schema: Schemas_RequestAlreadyProcessedException,
};

const acmpcaErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const createCertificateAuthorityOperation = () =>
  ({
    name: "CreateCertificateAuthority",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.CreateCertificateAuthority",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateCertificateAuthorityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCertificateAuthorityRequest,
    output: Schemas_CreateCertificateAuthorityResponse,
    errors: [
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidPolicyException,
      acmpcaErrorInvalidTagException,
      acmpcaErrorLimitExceededException,
    ],
  }) as const;

const createCertificateAuthorityAuditReportOperation = () =>
  ({
    name: "CreateCertificateAuthorityAuditReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.CreateCertificateAuthorityAuditReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateCertificateAuthorityAuditReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCertificateAuthorityAuditReportRequest,
    output: Schemas_CreateCertificateAuthorityAuditReportResponse,
    errors: [
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorRequestInProgressException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const createPermissionOperation = () =>
  ({
    name: "CreatePermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.CreatePermission",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePermissionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePermissionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorLimitExceededException,
      acmpcaErrorPermissionAlreadyExistsException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const deleteCertificateAuthorityOperation = () =>
  ({
    name: "DeleteCertificateAuthority",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.DeleteCertificateAuthority",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCertificateAuthorityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCertificateAuthorityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorConcurrentModificationException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const deletePermissionOperation = () =>
  ({
    name: "DeletePermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.DeletePermission",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePermissionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePermissionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const deletePolicyOperation = () =>
  ({
    name: "DeletePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.DeletePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorConcurrentModificationException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorLockoutPreventedException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const describeCertificateAuthorityOperation = () =>
  ({
    name: "DescribeCertificateAuthority",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.DescribeCertificateAuthority",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCertificateAuthorityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCertificateAuthorityRequest,
    output: Schemas_DescribeCertificateAuthorityResponse,
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const describeCertificateAuthorityAuditReportOperation = () =>
  ({
    name: "DescribeCertificateAuthorityAuditReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.DescribeCertificateAuthorityAuditReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCertificateAuthorityAuditReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCertificateAuthorityAuditReportRequest,
    output: Schemas_DescribeCertificateAuthorityAuditReportResponse,
    errors: [
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const getCertificateOperation = () =>
  ({
    name: "GetCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.GetCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCertificateRequest,
    output: Schemas_GetCertificateResponse,
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorRequestInProgressException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const getCertificateAuthorityCertificateOperation = () =>
  ({
    name: "GetCertificateAuthorityCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.GetCertificateAuthorityCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCertificateAuthorityCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCertificateAuthorityCertificateRequest,
    output: Schemas_GetCertificateAuthorityCertificateResponse,
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const getCertificateAuthorityCsrOperation = () =>
  ({
    name: "GetCertificateAuthorityCsr",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.GetCertificateAuthorityCsr",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCertificateAuthorityCsrRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCertificateAuthorityCsrRequest,
    output: Schemas_GetCertificateAuthorityCsrResponse,
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorRequestInProgressException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.GetPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPolicyRequest,
    output: Schemas_GetPolicyResponse,
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const importCertificateAuthorityCertificateOperation = () =>
  ({
    name: "ImportCertificateAuthorityCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.ImportCertificateAuthorityCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportCertificateAuthorityCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportCertificateAuthorityCertificateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorCertificateMismatchException,
      acmpcaErrorConcurrentModificationException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidRequestException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorMalformedCertificateException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorRequestInProgressException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const issueCertificateOperation = () =>
  ({
    name: "IssueCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.IssueCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_IssueCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_IssueCertificateRequest,
    output: Schemas_IssueCertificateResponse,
    errors: [
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorLimitExceededException,
      acmpcaErrorMalformedCSRException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const listCertificateAuthoritiesOperation = () =>
  ({
    name: "ListCertificateAuthorities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.ListCertificateAuthorities",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCertificateAuthoritiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCertificateAuthoritiesRequest,
    output: Schemas_ListCertificateAuthoritiesResponse,
    errors: [acmpcaErrorInvalidNextTokenException],
  }) as const;

const listPermissionsOperation = () =>
  ({
    name: "ListPermissions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.ListPermissions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPermissionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPermissionsRequest,
    output: Schemas_ListPermissionsResponse,
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidNextTokenException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.ListTags",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTagsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsRequest,
    output: Schemas_ListTagsResponse,
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const putPolicyOperation = () =>
  ({
    name: "PutPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.PutPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorConcurrentModificationException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidPolicyException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorLockoutPreventedException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const restoreCertificateAuthorityOperation = () =>
  ({
    name: "RestoreCertificateAuthority",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.RestoreCertificateAuthority",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RestoreCertificateAuthorityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RestoreCertificateAuthorityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const revokeCertificateOperation = () =>
  ({
    name: "RevokeCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.RevokeCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RevokeCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RevokeCertificateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorConcurrentModificationException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidRequestException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorLimitExceededException,
      acmpcaErrorRequestAlreadyProcessedException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorRequestInProgressException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const tagCertificateAuthorityOperation = () =>
  ({
    name: "TagCertificateAuthority",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.TagCertificateAuthority",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagCertificateAuthorityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagCertificateAuthorityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorInvalidTagException,
      acmpcaErrorResourceNotFoundException,
      acmpcaErrorTooManyTagsException,
    ],
  }) as const;

const untagCertificateAuthorityOperation = () =>
  ({
    name: "UntagCertificateAuthority",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.UntagCertificateAuthority",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagCertificateAuthorityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagCertificateAuthorityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorInvalidTagException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const updateCertificateAuthorityOperation = () =>
  ({
    name: "UpdateCertificateAuthority",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.UpdateCertificateAuthority",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateCertificateAuthorityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateCertificateAuthorityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorConcurrentModificationException,
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidPolicyException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

/** Creates a root or subordinate private certificate authority (CA). You must specify the CA configuration, an optional configuration for Online Certificate Status Protocol (OCSP) and/or a certificate revocation list (CRL), the CA type, and an optional idempotency token to avoid accidental creation of multiple CAs. The CA configuration specifies the name of the algorithm and key size to be used to create the CA private key, the type of signing algorithm that the CA uses, and X.500 subject information. The OCSP configuration can optionally specify a custom URL for the OCSP responder. The CRL configuration specifies the CRL expiration period in days (the validity period of the CRL), the Amazon S3 bucket that will contain the CRL, and a CNAME alias for the S3 bucket that is included in certificates issued by the CA. If successful, this action returns the Amazon Resource Name (ARN) of the CA. */
export const makeCreateCertificateAuthority = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(createCertificateAuthorityOperation()),
  );

/** Creates an audit report that lists every time that your CA private key is used to issue a certificate. The IssueCertificate and RevokeCertificate actions use the private key. */
export const makeCreateCertificateAuthorityAuditReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      createCertificateAuthorityAuditReportOperation(),
    ),
  );

/** Grants one or more permissions on a private CA to the Certificate Manager (ACM) service principal (acm.amazonaws.com). These permissions allow ACM to issue and renew ACM certificates that reside in the same Amazon Web Services account as the CA. Success means AWS accepted the request. */
export const makeCreatePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(createPermissionOperation()),
  );

/** Deletes a private certificate authority (CA). You must provide the Amazon Resource Name (ARN) of the private CA that you want to delete. You can find the ARN by calling the ListCertificateAuthorities action. Success means AWS accepted the request. */
export const makeDeleteCertificateAuthority = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(deleteCertificateAuthorityOperation()),
  );

/** Revokes permissions on a private CA granted to the Certificate Manager (ACM) service principal (acm.amazonaws.com). Success means AWS accepted the request. */
export const makeDeletePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(deletePermissionOperation()),
  );

/** Deletes the resource-based policy attached to a private CA. Deletion will remove any access that the policy has granted. If there is no policy attached to the private CA, this action will return successful. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(deletePolicyOperation()),
  );

/** Lists information about your private certificate authority (CA) or one that has been shared with you. You specify the private CA on input by its ARN (Amazon Resource Name). The output contains the status of your CA. This can be any of the following: */
export const makeDescribeCertificateAuthority = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(describeCertificateAuthorityOperation()),
  );

/** Lists information about a specific audit report created by calling the CreateCertificateAuthorityAuditReport action. Audit information is created every time the certificate authority (CA) private key is used. The private key is used when you call the IssueCertificate action or the RevokeCertificate action. */
export const makeDescribeCertificateAuthorityAuditReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      describeCertificateAuthorityAuditReportOperation(),
    ),
  );

/** Retrieves a certificate from your private CA or one that has been shared with you. The ARN of the certificate is returned when you call the IssueCertificate action. You must specify both the ARN of your private CA and the ARN of the issued certificate when calling the GetCertificate action. You can retrieve the certificate if it is in the ISSUED, EXPIRED, or REVOKED state. You can call the CreateCertificateAuthorityAuditReport action to create a report that contains information about all of the certificates issued and revoked by your private CA. */
export const makeGetCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(getCertificateOperation()),
  );

/** Retrieves the certificate and certificate chain for your private certificate authority (CA) or one that has been shared with you. Both the certificate and the chain are base64 PEM-encoded. The chain does not include the CA certificate. Each certificate in the chain signs the one before it. */
export const makeGetCertificateAuthorityCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      getCertificateAuthorityCertificateOperation(),
    ),
  );

/** Retrieves the certificate signing request (CSR) for your private certificate authority (CA). The CSR is created when you call the CreateCertificateAuthority action. Sign the CSR with your Amazon Web Services Private CA-hosted or on-premises root or subordinate CA. Then import the signed certificate back into Amazon Web Services Private CA by calling the ImportCertificateAuthorityCertificate action. The CSR is returned as a base64 PEM-encoded string. */
export const makeGetCertificateAuthorityCsr = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(getCertificateAuthorityCsrOperation()),
  );

/** Retrieves the resource-based policy attached to a private CA. If either the private CA resource or the policy cannot be found, this action returns a ResourceNotFoundException. */
export const makeGetPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(getPolicyOperation()),
  );

/** Imports a signed private CA certificate into Amazon Web Services Private CA. This action is used when you are using a chain of trust whose root is located outside Amazon Web Services Private CA. Before you can call this action, the following preparations must in place: Success means AWS accepted the request. */
export const makeImportCertificateAuthorityCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      importCertificateAuthorityCertificateOperation(),
    ),
  );

/** Uses your private certificate authority (CA), or one that has been shared with you, to issue a client certificate. This action returns the Amazon Resource Name (ARN) of the certificate. You can retrieve the certificate by calling the GetCertificate action and specifying the ARN. */
export const makeIssueCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(issueCertificateOperation()),
  );

/** Lists the private certificate authorities that you created by using the CreateCertificateAuthority action. This call returns one page. Use listCertificateAuthoritiesPages to read subsequent pages. */
export const makeListCertificateAuthorities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(listCertificateAuthoritiesOperation()),
  );

/** List all permissions on a private CA, if any, granted to the Certificate Manager (ACM) service principal (acm.amazonaws.com). This call returns one page. Use listPermissionsPages to read subsequent pages. */
export const makeListPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(listPermissionsOperation()),
  );

/** Lists the tags, if any, that are associated with your private CA or one that has been shared with you. Tags are labels that you can use to identify and organize your CAs. Each tag consists of a key and an optional value. Call the TagCertificateAuthority action to add one or more tags to your CA. Call the UntagCertificateAuthority action to remove tags. This call returns one page. Use listTagsPages to read subsequent pages. */
export const makeListTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(listTagsOperation()),
  );

/** Attaches a resource-based policy to a private CA. Success means AWS accepted the request. */
export const makePutPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(putPolicyOperation()),
  );

/** Restores a certificate authority (CA) that is in the DELETED state. You can restore a CA during the period that you defined in the PermanentDeletionTimeInDays parameter of the DeleteCertificateAuthority action. Currently, you can specify 7 to 30 days. If you did not specify a PermanentDeletionTimeInDays value, by default you can restore the CA at any time in a 30 day period. You can check the time remaining in the restoration period of a private CA in the DELETED state by calling the DescribeCertificateAuthority or ListCertificateAuthorities actions. The status of a restored CA is set to its pre-deletion status when the RestoreCertificateAuthority action returns. To change its status to ACTIVE, call the UpdateCertificateAuthority action. If the private CA was in the PENDING_CERTIFICATE state at deletion, you must use the ImportCertificateAuthorityCertificate action to import a certificate authority into the private CA before it can be activated. You cannot restore a CA after the restoration period has ended. Success means AWS accepted the request. */
export const makeRestoreCertificateAuthority = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(restoreCertificateAuthorityOperation()),
  );

/** Revokes a certificate that was issued inside Amazon Web Services Private CA. If you enable a certificate revocation list (CRL) when you create or update your private CA, information about the revoked certificates will be included in the CRL. Amazon Web Services Private CA writes the CRL to an S3 bucket that you specify. A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason the CRL update fails, Amazon Web Services Private CA attempts makes further attempts every 15 minutes. With Amazon CloudWatch, you can create alarms for the metrics CRLGenerated and MisconfiguredCRLBucket. For more information, see Supported CloudWatch Metrics. Success means AWS accepted the request. */
export const makeRevokeCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(revokeCertificateOperation()),
  );

/** Adds one or more tags to your private CA. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. You specify the private CA on input by its Amazon Resource Name (ARN). You specify the tag by using a key-value pair. You can apply a tag to just one private CA if you want to identify a specific characteristic of that CA, or you can apply the same tag to multiple private CAs if you want to filter for a common relationship among those CAs. To remove one or more tags, use the UntagCertificateAuthority action. Call the ListTags action to see what tags are associated with your CA. Success means AWS accepted the request. */
export const makeTagCertificateAuthority = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(tagCertificateAuthorityOperation()),
  );

/** Remove one or more tags from your private CA. A tag consists of a key-value pair. If you do not specify the value portion of the tag when calling this action, the tag will be removed regardless of value. If you specify a value, the tag is removed only if it is associated with the specified value. To add tags to a private CA, use the TagCertificateAuthority. Call the ListTags action to see what tags are associated with your CA. Success means AWS accepted the request. */
export const makeUntagCertificateAuthority = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(untagCertificateAuthorityOperation()),
  );

/** Updates the status or configuration of a private certificate authority (CA). Your private CA must be in the ACTIVE or DISABLED state before you can update it. You can disable a private CA that is in the ACTIVE state or make a CA that is in the DISABLED state active again. Success means AWS accepted the request. */
export const makeUpdateCertificateAuthority = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(updateCertificateAuthorityOperation()),
  );

/** The makeACMPCAClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeACMPCAClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(acmpcaService);
    const bindOperationPages = aws.bindOperationPages(acmpcaService);
    const listCertificateAuthoritiesOperationDefinition =
      listCertificateAuthoritiesOperation();
    const listPermissionsOperationDefinition = listPermissionsOperation();
    const listTagsOperationDefinition = listTagsOperation();
    return {
      /** Creates a root or subordinate private certificate authority (CA). You must specify the CA configuration, an optional configuration for Online Certificate Status Protocol (OCSP) and/or a certificate revocation list (CRL), the CA type, and an optional idempotency token to avoid accidental creation of multiple CAs. The CA configuration specifies the name of the algorithm and key size to be used to create the CA private key, the type of signing algorithm that the CA uses, and X.500 subject information. The OCSP configuration can optionally specify a custom URL for the OCSP responder. The CRL configuration specifies the CRL expiration period in days (the validity period of the CRL), the Amazon S3 bucket that will contain the CRL, and a CNAME alias for the S3 bucket that is included in certificates issued by the CA. If successful, this action returns the Amazon Resource Name (ARN) of the CA. */
      createCertificateAuthority: bindOperation(
        createCertificateAuthorityOperation(),
      ),
      /** Creates an audit report that lists every time that your CA private key is used to issue a certificate. The IssueCertificate and RevokeCertificate actions use the private key. */
      createCertificateAuthorityAuditReport: bindOperation(
        createCertificateAuthorityAuditReportOperation(),
      ),
      /** Grants one or more permissions on a private CA to the Certificate Manager (ACM) service principal (acm.amazonaws.com). These permissions allow ACM to issue and renew ACM certificates that reside in the same Amazon Web Services account as the CA. Success means AWS accepted the request. */
      createPermission: bindOperation(createPermissionOperation()),
      /** Deletes a private certificate authority (CA). You must provide the Amazon Resource Name (ARN) of the private CA that you want to delete. You can find the ARN by calling the ListCertificateAuthorities action. Success means AWS accepted the request. */
      deleteCertificateAuthority: bindOperation(
        deleteCertificateAuthorityOperation(),
      ),
      /** Revokes permissions on a private CA granted to the Certificate Manager (ACM) service principal (acm.amazonaws.com). Success means AWS accepted the request. */
      deletePermission: bindOperation(deletePermissionOperation()),
      /** Deletes the resource-based policy attached to a private CA. Deletion will remove any access that the policy has granted. If there is no policy attached to the private CA, this action will return successful. Success means AWS accepted the request. */
      deletePolicy: bindOperation(deletePolicyOperation()),
      /** Lists information about your private certificate authority (CA) or one that has been shared with you. You specify the private CA on input by its ARN (Amazon Resource Name). The output contains the status of your CA. This can be any of the following: */
      describeCertificateAuthority: bindOperation(
        describeCertificateAuthorityOperation(),
      ),
      /** Lists information about a specific audit report created by calling the CreateCertificateAuthorityAuditReport action. Audit information is created every time the certificate authority (CA) private key is used. The private key is used when you call the IssueCertificate action or the RevokeCertificate action. */
      describeCertificateAuthorityAuditReport: bindOperation(
        describeCertificateAuthorityAuditReportOperation(),
      ),
      /** Retrieves a certificate from your private CA or one that has been shared with you. The ARN of the certificate is returned when you call the IssueCertificate action. You must specify both the ARN of your private CA and the ARN of the issued certificate when calling the GetCertificate action. You can retrieve the certificate if it is in the ISSUED, EXPIRED, or REVOKED state. You can call the CreateCertificateAuthorityAuditReport action to create a report that contains information about all of the certificates issued and revoked by your private CA. */
      getCertificate: bindOperation(getCertificateOperation()),
      /** Retrieves the certificate and certificate chain for your private certificate authority (CA) or one that has been shared with you. Both the certificate and the chain are base64 PEM-encoded. The chain does not include the CA certificate. Each certificate in the chain signs the one before it. */
      getCertificateAuthorityCertificate: bindOperation(
        getCertificateAuthorityCertificateOperation(),
      ),
      /** Retrieves the certificate signing request (CSR) for your private certificate authority (CA). The CSR is created when you call the CreateCertificateAuthority action. Sign the CSR with your Amazon Web Services Private CA-hosted or on-premises root or subordinate CA. Then import the signed certificate back into Amazon Web Services Private CA by calling the ImportCertificateAuthorityCertificate action. The CSR is returned as a base64 PEM-encoded string. */
      getCertificateAuthorityCsr: bindOperation(
        getCertificateAuthorityCsrOperation(),
      ),
      /** Retrieves the resource-based policy attached to a private CA. If either the private CA resource or the policy cannot be found, this action returns a ResourceNotFoundException. */
      getPolicy: bindOperation(getPolicyOperation()),
      /** Imports a signed private CA certificate into Amazon Web Services Private CA. This action is used when you are using a chain of trust whose root is located outside Amazon Web Services Private CA. Before you can call this action, the following preparations must in place: Success means AWS accepted the request. */
      importCertificateAuthorityCertificate: bindOperation(
        importCertificateAuthorityCertificateOperation(),
      ),
      /** Uses your private certificate authority (CA), or one that has been shared with you, to issue a client certificate. This action returns the Amazon Resource Name (ARN) of the certificate. You can retrieve the certificate by calling the GetCertificate action and specifying the ARN. */
      issueCertificate: bindOperation(issueCertificateOperation()),
      /** Lists the private certificate authorities that you created by using the CreateCertificateAuthority action. This call returns one page. Use listCertificateAuthoritiesPages to read subsequent pages. */
      listCertificateAuthorities: bindOperation(
        listCertificateAuthoritiesOperationDefinition,
      ),
      /** List all permissions on a private CA, if any, granted to the Certificate Manager (ACM) service principal (acm.amazonaws.com). This call returns one page. Use listPermissionsPages to read subsequent pages. */
      listPermissions: bindOperation(listPermissionsOperationDefinition),
      /** Lists the tags, if any, that are associated with your private CA or one that has been shared with you. Tags are labels that you can use to identify and organize your CAs. Each tag consists of a key and an optional value. Call the TagCertificateAuthority action to add one or more tags to your CA. Call the UntagCertificateAuthority action to remove tags. This call returns one page. Use listTagsPages to read subsequent pages. */
      listTags: bindOperation(listTagsOperationDefinition),
      /** Attaches a resource-based policy to a private CA. Success means AWS accepted the request. */
      putPolicy: bindOperation(putPolicyOperation()),
      /** Restores a certificate authority (CA) that is in the DELETED state. You can restore a CA during the period that you defined in the PermanentDeletionTimeInDays parameter of the DeleteCertificateAuthority action. Currently, you can specify 7 to 30 days. If you did not specify a PermanentDeletionTimeInDays value, by default you can restore the CA at any time in a 30 day period. You can check the time remaining in the restoration period of a private CA in the DELETED state by calling the DescribeCertificateAuthority or ListCertificateAuthorities actions. The status of a restored CA is set to its pre-deletion status when the RestoreCertificateAuthority action returns. To change its status to ACTIVE, call the UpdateCertificateAuthority action. If the private CA was in the PENDING_CERTIFICATE state at deletion, you must use the ImportCertificateAuthorityCertificate action to import a certificate authority into the private CA before it can be activated. You cannot restore a CA after the restoration period has ended. Success means AWS accepted the request. */
      restoreCertificateAuthority: bindOperation(
        restoreCertificateAuthorityOperation(),
      ),
      /** Revokes a certificate that was issued inside Amazon Web Services Private CA. If you enable a certificate revocation list (CRL) when you create or update your private CA, information about the revoked certificates will be included in the CRL. Amazon Web Services Private CA writes the CRL to an S3 bucket that you specify. A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason the CRL update fails, Amazon Web Services Private CA attempts makes further attempts every 15 minutes. With Amazon CloudWatch, you can create alarms for the metrics CRLGenerated and MisconfiguredCRLBucket. For more information, see Supported CloudWatch Metrics. Success means AWS accepted the request. */
      revokeCertificate: bindOperation(revokeCertificateOperation()),
      /** Adds one or more tags to your private CA. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. You specify the private CA on input by its Amazon Resource Name (ARN). You specify the tag by using a key-value pair. You can apply a tag to just one private CA if you want to identify a specific characteristic of that CA, or you can apply the same tag to multiple private CAs if you want to filter for a common relationship among those CAs. To remove one or more tags, use the UntagCertificateAuthority action. Call the ListTags action to see what tags are associated with your CA. Success means AWS accepted the request. */
      tagCertificateAuthority: bindOperation(
        tagCertificateAuthorityOperation(),
      ),
      /** Remove one or more tags from your private CA. A tag consists of a key-value pair. If you do not specify the value portion of the tag when calling this action, the tag will be removed regardless of value. If you specify a value, the tag is removed only if it is associated with the specified value. To add tags to a private CA, use the TagCertificateAuthority. Call the ListTags action to see what tags are associated with your CA. Success means AWS accepted the request. */
      untagCertificateAuthority: bindOperation(
        untagCertificateAuthorityOperation(),
      ),
      /** Updates the status or configuration of a private certificate authority (CA). Your private CA must be in the ACTIVE or DISABLED state before you can update it. You can disable a private CA that is in the ACTIVE state or make a CA that is in the DISABLED state active again. Success means AWS accepted the request. */
      updateCertificateAuthority: bindOperation(
        updateCertificateAuthorityOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCertificateAuthoritiesPages: bindOperationPages(
        listCertificateAuthoritiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPermissionsPages: bindOperationPages(
        listPermissionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsPages: bindOperationPages(listTagsOperationDefinition),
    };
  },
);
