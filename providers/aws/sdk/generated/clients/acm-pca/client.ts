import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  BatchCreateCertificateAuthorityReplicaRequest,
  BatchCreateCertificateAuthorityReplicaResponse,
  CertificateMismatchException,
  ConcurrentModificationException,
  ConflictException,
  CreateCertificateAuthorityAssociationRequest,
  CreateCertificateAuthorityAuditReportRequest,
  CreateCertificateAuthorityAuditReportResponse,
  CreateCertificateAuthorityReplicaRequest,
  CreateCertificateAuthorityReplicaResponse,
  CreateCertificateAuthorityRequest,
  CreateCertificateAuthorityResponse,
  CreatePermissionRequest,
  DeleteCertificateAuthorityAssociationRequest,
  DeleteCertificateAuthorityRequest,
  DeletePermissionRequest,
  DeletePolicyRequest,
  DescribeCertificateAuthorityAuditReportRequest,
  DescribeCertificateAuthorityAuditReportResponse,
  DescribeCertificateAuthorityRequest,
  DescribeCertificateAuthorityResponse,
  GetCertificateAuthorityCertificateRequest,
  GetCertificateAuthorityCertificateResponse,
  GetCertificateAuthorityCsrRequest,
  GetCertificateAuthorityCsrResponse,
  GetCertificateRequest,
  GetCertificateResponse,
  GetPolicyRequest,
  GetPolicyResponse,
  ImportCertificateAuthorityCertificateRequest,
  InvalidArgsException,
  InvalidArnException,
  InvalidNextTokenException,
  InvalidPolicyException,
  InvalidRequestException,
  InvalidStateException,
  InvalidTagException,
  IssueCertificateRequest,
  IssueCertificateResponse,
  LimitExceededException,
  ListCertificateAuthoritiesRequest,
  ListCertificateAuthoritiesResponse,
  ListCertificateAuthorityAssociationsRequest,
  ListCertificateAuthorityAssociationsResponse,
  ListCertificateAuthorityReplicasRequest,
  ListCertificateAuthorityReplicasResponse,
  ListPermissionsRequest,
  ListPermissionsResponse,
  ListTagsRequest,
  ListTagsResponse,
  LockoutPreventedException,
  MalformedCertificateException,
  MalformedCSRException,
  PermissionAlreadyExistsException,
  PutPolicyRequest,
  RequestAlreadyProcessedException,
  RequestFailedException,
  RequestInProgressException,
  ResourceInUseException,
  ResourceNotFoundException,
  RestoreCertificateAuthorityRequest,
  RevokeCertificateRequest,
  TagCertificateAuthorityRequest,
  TooManyTagsException,
  UntagCertificateAuthorityRequest,
  UpdateCertificateAuthorityRequest,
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
  schema: InvalidArgsException,
};

const acmpcaErrorInvalidArnException = {
  name: "InvalidArnException",
  retryable: null,
  schema: InvalidArnException,
};

const acmpcaErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: InvalidStateException,
};

const acmpcaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const acmpcaErrorInvalidPolicyException = {
  name: "InvalidPolicyException",
  retryable: null,
  schema: InvalidPolicyException,
};

const acmpcaErrorInvalidTagException = {
  name: "InvalidTagException",
  retryable: null,
  schema: InvalidTagException,
};

const acmpcaErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const acmpcaErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const acmpcaErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const acmpcaErrorRequestFailedException = {
  name: "RequestFailedException",
  retryable: null,
  schema: RequestFailedException,
};

const acmpcaErrorRequestInProgressException = {
  name: "RequestInProgressException",
  retryable: null,
  schema: RequestInProgressException,
};

const acmpcaErrorPermissionAlreadyExistsException = {
  name: "PermissionAlreadyExistsException",
  retryable: null,
  schema: PermissionAlreadyExistsException,
};

const acmpcaErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const acmpcaErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const acmpcaErrorLockoutPreventedException = {
  name: "LockoutPreventedException",
  retryable: null,
  schema: LockoutPreventedException,
};

const acmpcaErrorCertificateMismatchException = {
  name: "CertificateMismatchException",
  retryable: null,
  schema: CertificateMismatchException,
};

const acmpcaErrorMalformedCertificateException = {
  name: "MalformedCertificateException",
  retryable: null,
  schema: MalformedCertificateException,
};

const acmpcaErrorMalformedCSRException = {
  name: "MalformedCSRException",
  retryable: null,
  schema: MalformedCSRException,
};

const acmpcaErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const acmpcaErrorRequestAlreadyProcessedException = {
  name: "RequestAlreadyProcessedException",
  retryable: null,
  schema: RequestAlreadyProcessedException,
};

const acmpcaErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const batchCreateCertificateAuthorityReplicaOperation = () =>
  ({
    name: "BatchCreateCertificateAuthorityReplica",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.BatchCreateCertificateAuthorityReplica",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchCreateCertificateAuthorityReplicaRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchCreateCertificateAuthorityReplicaRequest,
    output: BatchCreateCertificateAuthorityReplicaResponse,
    errors: [
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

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
      payload: CreateCertificateAuthorityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCertificateAuthorityRequest,
    output: CreateCertificateAuthorityResponse,
    errors: [
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidPolicyException,
      acmpcaErrorInvalidTagException,
      acmpcaErrorLimitExceededException,
    ],
  }) as const;

const createCertificateAuthorityAssociationOperation = () =>
  ({
    name: "CreateCertificateAuthorityAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.CreateCertificateAuthorityAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateCertificateAuthorityAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCertificateAuthorityAssociationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorConflictException,
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorResourceNotFoundException,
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
      payload: CreateCertificateAuthorityAuditReportRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCertificateAuthorityAuditReportRequest,
    output: CreateCertificateAuthorityAuditReportResponse,
    errors: [
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidRequestException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorRequestInProgressException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const createCertificateAuthorityReplicaOperation = () =>
  ({
    name: "CreateCertificateAuthorityReplica",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.CreateCertificateAuthorityReplica",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: CreateCertificateAuthorityReplicaRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCertificateAuthorityReplicaRequest,
    output: CreateCertificateAuthorityReplicaResponse,
    errors: [
      acmpcaErrorConflictException,
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorInvalidTagException,
      acmpcaErrorLimitExceededException,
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
      payload: CreatePermissionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePermissionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidRequestException,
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
      payload: DeleteCertificateAuthorityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCertificateAuthorityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorConcurrentModificationException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorResourceInUseException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const deleteCertificateAuthorityAssociationOperation = () =>
  ({
    name: "DeleteCertificateAuthorityAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.DeleteCertificateAuthorityAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteCertificateAuthorityAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCertificateAuthorityAssociationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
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
      payload: DeletePermissionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePermissionRequest,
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
      payload: DeletePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorConcurrentModificationException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidRequestException,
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
      payload: DescribeCertificateAuthorityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCertificateAuthorityRequest,
    output: DescribeCertificateAuthorityResponse,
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
      payload: DescribeCertificateAuthorityAuditReportRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCertificateAuthorityAuditReportRequest,
    output: DescribeCertificateAuthorityAuditReportResponse,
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
      payload: GetCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCertificateRequest,
    output: GetCertificateResponse,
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
      payload: GetCertificateAuthorityCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCertificateAuthorityCertificateRequest,
    output: GetCertificateAuthorityCertificateResponse,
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
      payload: GetCertificateAuthorityCsrRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCertificateAuthorityCsrRequest,
    output: GetCertificateAuthorityCsrResponse,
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
      payload: GetPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPolicyRequest,
    output: GetPolicyResponse,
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
      payload: ImportCertificateAuthorityCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportCertificateAuthorityCertificateRequest,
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
      payload: IssueCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: IssueCertificateRequest,
    output: IssueCertificateResponse,
    errors: [
      acmpcaErrorConflictException,
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidStateException,
      acmpcaErrorLimitExceededException,
      acmpcaErrorMalformedCSRException,
      acmpcaErrorRequestFailedException,
      acmpcaErrorRequestInProgressException,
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
      payload: ListCertificateAuthoritiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCertificateAuthoritiesRequest,
    output: ListCertificateAuthoritiesResponse,
    errors: [acmpcaErrorInvalidNextTokenException],
  }) as const;

const listCertificateAuthorityAssociationsOperation = () =>
  ({
    name: "ListCertificateAuthorityAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.ListCertificateAuthorityAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCertificateAuthorityAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCertificateAuthorityAssociationsRequest,
    output: ListCertificateAuthorityAssociationsResponse,
    errors: [
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidNextTokenException,
      acmpcaErrorResourceNotFoundException,
    ],
  }) as const;

const listCertificateAuthorityReplicasOperation = () =>
  ({
    name: "ListCertificateAuthorityReplicas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ACMPrivateCA.ListCertificateAuthorityReplicas",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCertificateAuthorityReplicasRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCertificateAuthorityReplicasRequest,
    output: ListCertificateAuthorityReplicasResponse,
    errors: [
      acmpcaErrorInvalidArgsException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidNextTokenException,
      acmpcaErrorResourceNotFoundException,
    ],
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
      payload: ListPermissionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPermissionsRequest,
    output: ListPermissionsResponse,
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
      payload: ListTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsRequest,
    output: ListTagsResponse,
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
      payload: PutPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmpcaErrorConcurrentModificationException,
      acmpcaErrorInvalidArnException,
      acmpcaErrorInvalidPolicyException,
      acmpcaErrorInvalidRequestException,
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
      payload: RestoreCertificateAuthorityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RestoreCertificateAuthorityRequest,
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
      payload: RevokeCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RevokeCertificateRequest,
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
      payload: TagCertificateAuthorityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagCertificateAuthorityRequest,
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
      payload: UntagCertificateAuthorityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagCertificateAuthorityRequest,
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
      payload: UpdateCertificateAuthorityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCertificateAuthorityRequest,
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

/** Creates replicas of an ACTIVE multi-Region private certificate authority (CA) in up to 20 Amazon Web Services Regions. Call this operation in the Region of the primary CA. Each replica has the same Amazon Resource Name (ARN) as the primary CA, except for the Region, and counts against the CA quota of its Region. */
export const makeBatchCreateCertificateAuthorityReplica = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      batchCreateCertificateAuthorityReplicaOperation(),
    ),
  );

/** Creates a root or subordinate private certificate authority (CA). You must specify the CA configuration, an optional configuration for Online Certificate Status Protocol (OCSP) and/or a certificate revocation list (CRL), the CA type, and an optional idempotency token to avoid accidental creation of multiple CAs. The CA configuration specifies the name of the algorithm and key size to be used to create the CA private key, the type of signing algorithm that the CA uses, and X.500 subject information. The OCSP configuration can optionally specify a custom URL for the OCSP responder. The CRL configuration specifies the CRL expiration period in days (the validity period of the CRL), the Amazon S3 bucket that will contain the CRL, and a CNAME alias for the S3 bucket that is included in certificates issued by the CA. If successful, this action returns the Amazon Resource Name (ARN) of the CA. */
export const makeCreateCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(createCertificateAuthorityOperation()),
  );

/** Associates an Amazon Web Services resource with a service-affiliated private certificate authority (CA), authorizing the affiliated Amazon Web Services service to use the CA to issue certificates for that resource. The association is identified by the private CA and the Amazon Resource Name (ARN) of the associated resource. This operation is idempotent; associating a resource that is already associated with the private CA succeeds. Success means AWS accepted the request. */
export const makeCreateCertificateAuthorityAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      createCertificateAuthorityAssociationOperation(),
    ),
  );

/** Creates an audit report that lists every time that your CA private key is used to issue a certificate. The IssueCertificate and RevokeCertificate actions use the private key. */
export const makeCreateCertificateAuthorityAuditReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      createCertificateAuthorityAuditReportOperation(),
    ),
  );

/** Creates a replica of an ACTIVE multi-Region private certificate authority (CA) in the Amazon Web Services Region that you specify. Call this operation in the Region of the primary CA. The replica has the same Amazon Resource Name (ARN) as the primary CA, except for the Region, and counts against the CA quota of its Region. If the Region already has a replica, the operation returns a ConflictException. */
export const makeCreateCertificateAuthorityReplica = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      createCertificateAuthorityReplicaOperation(),
    ),
  );

/** Grants one or more permissions on a private CA to the Certificate Manager (ACM) service principal (acm.amazonaws.com). These permissions allow ACM to issue and renew ACM certificates that reside in the same Amazon Web Services account as the CA. Success means AWS accepted the request. */
export const makeCreatePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(createPermissionOperation()),
  );

/** Deletes a private certificate authority (CA). You must provide the Amazon Resource Name (ARN) of the private CA that you want to delete. You can find the ARN by calling the ListCertificateAuthorities action. Success means AWS accepted the request. */
export const makeDeleteCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(deleteCertificateAuthorityOperation()),
  );

/** Removes the association between an Amazon Web Services resource and a service-affiliated private certificate authority (CA). After the association is removed, the affiliated Amazon Web Services service can no longer use the CA to issue certificates for that resource. This operation is idempotent; removing an association that does not exist succeeds. Success means AWS accepted the request. */
export const makeDeleteCertificateAuthorityAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      deleteCertificateAuthorityAssociationOperation(),
    ),
  );

/** Revokes permissions on a private CA granted to the Certificate Manager (ACM) service principal (acm.amazonaws.com). Success means AWS accepted the request. */
export const makeDeletePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(deletePermissionOperation()),
  );

/** Deletes the resource-based policy attached to a private CA. Deletion will remove any access that the policy has granted. If there is no policy attached to the private CA, this action will return successful. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(deletePolicyOperation()),
  );

/** Lists information about your private certificate authority (CA) or one that has been shared with you. You specify the private CA on input by its ARN (Amazon Resource Name). The output contains the status of your CA. This can be any of the following: */
export const makeDescribeCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(describeCertificateAuthorityOperation()),
  );

/** Lists information about a specific audit report created by calling the CreateCertificateAuthorityAuditReport action. Audit information is created every time the certificate authority (CA) private key is used. The private key is used when you call the IssueCertificate action or the RevokeCertificate action. */
export const makeDescribeCertificateAuthorityAuditReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      describeCertificateAuthorityAuditReportOperation(),
    ),
  );

/** Retrieves a certificate from your private CA or one that has been shared with you. The ARN of the certificate is returned when you call the IssueCertificate action. You must specify both the ARN of your private CA and the ARN of the issued certificate when calling the GetCertificate action. You can retrieve the certificate if it is in the ISSUED, EXPIRED, or REVOKED state. You can call the CreateCertificateAuthorityAuditReport action to create a report that contains information about all of the certificates issued and revoked by your private CA. */
export const makeGetCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(getCertificateOperation()),
  );

/** Retrieves the certificate and certificate chain for your private certificate authority (CA) or one that has been shared with you. Both the certificate and the chain are base64 PEM-encoded. The chain does not include the CA certificate. Each certificate in the chain signs the one before it. */
export const makeGetCertificateAuthorityCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      getCertificateAuthorityCertificateOperation(),
    ),
  );

/** Retrieves the certificate signing request (CSR) for your private certificate authority (CA). The CSR is created when you call the CreateCertificateAuthority action. Sign the CSR with your Amazon Web Services Private CA-hosted or on-premises root or subordinate CA. Then import the signed certificate back into Amazon Web Services Private CA by calling the ImportCertificateAuthorityCertificate action. The CSR is returned as a base64 PEM-encoded string. */
export const makeGetCertificateAuthorityCsr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(getCertificateAuthorityCsrOperation()),
  );

/** Retrieves the resource-based policy attached to a private CA. If either the private CA resource or the policy cannot be found, this action returns a ResourceNotFoundException. */
export const makeGetPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(getPolicyOperation()),
  );

/** Imports a signed private CA certificate into Amazon Web Services Private CA. This action is used when you are using a chain of trust whose root is located outside Amazon Web Services Private CA. Before you can call this action, the following preparations must in place: Success means AWS accepted the request. */
export const makeImportCertificateAuthorityCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      importCertificateAuthorityCertificateOperation(),
    ),
  );

/** Uses your private certificate authority (CA), or one that has been shared with you, to issue a client certificate. This action returns the Amazon Resource Name (ARN) of the certificate. You can retrieve the certificate by calling the GetCertificate action and specifying the ARN. */
export const makeIssueCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(issueCertificateOperation()),
  );

/** Lists the private certificate authorities that you created by using the CreateCertificateAuthority action. This call returns one page. Use listCertificateAuthoritiesPages to read subsequent pages. */
export const makeListCertificateAuthorities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(listCertificateAuthoritiesOperation()),
  );

/** Lists the resource associations for a service-affiliated private certificate authority (CA). Each entry pairs the private CA with an associated Amazon Web Services resource. The results can be paginated. This call returns one page. Use listCertificateAuthorityAssociationsPages to read subsequent pages. */
export const makeListCertificateAuthorityAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      listCertificateAuthorityAssociationsOperation(),
    ),
  );

/** Lists the replicas of a multi-Region private certificate authority (CA). Call this operation in the Region of the primary CA, and specify the ARN of the primary CA. The response does not include deleted replicas. We recommend using pagination to ensure that the operation returns quickly and successfully. To retrieve additional replicas, use the NextToken value from the response in a subsequent request. This call returns one page. Use listCertificateAuthorityReplicasPages to read subsequent pages. */
export const makeListCertificateAuthorityReplicas = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(
      listCertificateAuthorityReplicasOperation(),
    ),
  );

/** List all permissions on a private CA, if any, granted to the Certificate Manager (ACM) service principal (acm.amazonaws.com). This call returns one page. Use listPermissionsPages to read subsequent pages. */
export const makeListPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(listPermissionsOperation()),
  );

/** Lists the tags, if any, that are associated with your private CA or one that has been shared with you. Tags are labels that you can use to identify and organize your CAs. Each tag consists of a key and an optional value. Call the TagCertificateAuthority action to add one or more tags to your CA. Call the UntagCertificateAuthority action to remove tags. This call returns one page. Use listTagsPages to read subsequent pages. */
export const makeListTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(listTagsOperation()),
  );

/** Attaches a resource-based policy to a private CA. Success means AWS accepted the request. */
export const makePutPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(putPolicyOperation()),
  );

/** Restores a certificate authority (CA) that is in the DELETED state. You can restore a CA during the period that you defined in the PermanentDeletionTimeInDays parameter of the DeleteCertificateAuthority action. Currently, you can specify 7 to 30 days. If you did not specify a PermanentDeletionTimeInDays value, by default you can restore the CA at any time in a 30 day period. You can check the time remaining in the restoration period of a private CA in the DELETED state by calling the DescribeCertificateAuthority or ListCertificateAuthorities actions. The status of a restored CA is set to its pre-deletion status when the RestoreCertificateAuthority action returns. To change its status to ACTIVE, call the UpdateCertificateAuthority action. If the private CA was in the PENDING_CERTIFICATE state at deletion, you must use the ImportCertificateAuthorityCertificate action to import a certificate authority into the private CA before it can be activated. You cannot restore a CA after the restoration period has ended. Success means AWS accepted the request. */
export const makeRestoreCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(restoreCertificateAuthorityOperation()),
  );

/** Revokes a certificate that was issued inside Amazon Web Services Private CA. If you enable a certificate revocation list (CRL) when you create or update your private CA, information about the revoked certificates will be included in the CRL. Amazon Web Services Private CA writes the CRL to an S3 bucket that you specify. A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason the CRL update fails, Amazon Web Services Private CA attempts makes further attempts every 15 minutes. With Amazon CloudWatch, you can create alarms for the metrics CRLGenerated and MisconfiguredCRLBucket. For more information, see Supported CloudWatch Metrics. Success means AWS accepted the request. */
export const makeRevokeCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(revokeCertificateOperation()),
  );

/** Adds one or more tags to your private CA. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. You specify the private CA on input by its Amazon Resource Name (ARN). You specify the tag by using a key-value pair. You can apply a tag to just one private CA if you want to identify a specific characteristic of that CA, or you can apply the same tag to multiple private CAs if you want to filter for a common relationship among those CAs. To remove one or more tags, use the UntagCertificateAuthority action. Call the ListTags action to see what tags are associated with your CA. Success means AWS accepted the request. */
export const makeTagCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(tagCertificateAuthorityOperation()),
  );

/** Remove one or more tags from your private CA. A tag consists of a key-value pair. If you do not specify the value portion of the tag when calling this action, the tag will be removed regardless of value. If you specify a value, the tag is removed only if it is associated with the specified value. To add tags to a private CA, use the TagCertificateAuthority. Call the ListTags action to see what tags are associated with your CA. Success means AWS accepted the request. */
export const makeUntagCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(untagCertificateAuthorityOperation()),
  );

/** Updates the status or configuration of a private certificate authority (CA). Your private CA must be in the ACTIVE or DISABLED state before you can update it. You can disable a private CA that is in the ACTIVE state or make a CA that is in the DISABLED state active again. Success means AWS accepted the request. */
export const makeUpdateCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmpcaService)(updateCertificateAuthorityOperation()),
  );

/** The makeACMPCAClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeACMPCAClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(acmpcaService);
  const bindOperationPages = aws.bindOperationPages(acmpcaService);
  const listCertificateAuthoritiesOperationDefinition =
    listCertificateAuthoritiesOperation();
  const listCertificateAuthorityAssociationsOperationDefinition =
    listCertificateAuthorityAssociationsOperation();
  const listCertificateAuthorityReplicasOperationDefinition =
    listCertificateAuthorityReplicasOperation();
  const listPermissionsOperationDefinition = listPermissionsOperation();
  const listTagsOperationDefinition = listTagsOperation();
  return {
    /** Creates replicas of an ACTIVE multi-Region private certificate authority (CA) in up to 20 Amazon Web Services Regions. Call this operation in the Region of the primary CA. Each replica has the same Amazon Resource Name (ARN) as the primary CA, except for the Region, and counts against the CA quota of its Region. */
    batchCreateCertificateAuthorityReplica: bindOperation(
      batchCreateCertificateAuthorityReplicaOperation(),
    ),
    /** Creates a root or subordinate private certificate authority (CA). You must specify the CA configuration, an optional configuration for Online Certificate Status Protocol (OCSP) and/or a certificate revocation list (CRL), the CA type, and an optional idempotency token to avoid accidental creation of multiple CAs. The CA configuration specifies the name of the algorithm and key size to be used to create the CA private key, the type of signing algorithm that the CA uses, and X.500 subject information. The OCSP configuration can optionally specify a custom URL for the OCSP responder. The CRL configuration specifies the CRL expiration period in days (the validity period of the CRL), the Amazon S3 bucket that will contain the CRL, and a CNAME alias for the S3 bucket that is included in certificates issued by the CA. If successful, this action returns the Amazon Resource Name (ARN) of the CA. */
    createCertificateAuthority: bindOperation(
      createCertificateAuthorityOperation(),
    ),
    /** Associates an Amazon Web Services resource with a service-affiliated private certificate authority (CA), authorizing the affiliated Amazon Web Services service to use the CA to issue certificates for that resource. The association is identified by the private CA and the Amazon Resource Name (ARN) of the associated resource. This operation is idempotent; associating a resource that is already associated with the private CA succeeds. Success means AWS accepted the request. */
    createCertificateAuthorityAssociation: bindOperation(
      createCertificateAuthorityAssociationOperation(),
    ),
    /** Creates an audit report that lists every time that your CA private key is used to issue a certificate. The IssueCertificate and RevokeCertificate actions use the private key. */
    createCertificateAuthorityAuditReport: bindOperation(
      createCertificateAuthorityAuditReportOperation(),
    ),
    /** Creates a replica of an ACTIVE multi-Region private certificate authority (CA) in the Amazon Web Services Region that you specify. Call this operation in the Region of the primary CA. The replica has the same Amazon Resource Name (ARN) as the primary CA, except for the Region, and counts against the CA quota of its Region. If the Region already has a replica, the operation returns a ConflictException. */
    createCertificateAuthorityReplica: bindOperation(
      createCertificateAuthorityReplicaOperation(),
    ),
    /** Grants one or more permissions on a private CA to the Certificate Manager (ACM) service principal (acm.amazonaws.com). These permissions allow ACM to issue and renew ACM certificates that reside in the same Amazon Web Services account as the CA. Success means AWS accepted the request. */
    createPermission: bindOperation(createPermissionOperation()),
    /** Deletes a private certificate authority (CA). You must provide the Amazon Resource Name (ARN) of the private CA that you want to delete. You can find the ARN by calling the ListCertificateAuthorities action. Success means AWS accepted the request. */
    deleteCertificateAuthority: bindOperation(
      deleteCertificateAuthorityOperation(),
    ),
    /** Removes the association between an Amazon Web Services resource and a service-affiliated private certificate authority (CA). After the association is removed, the affiliated Amazon Web Services service can no longer use the CA to issue certificates for that resource. This operation is idempotent; removing an association that does not exist succeeds. Success means AWS accepted the request. */
    deleteCertificateAuthorityAssociation: bindOperation(
      deleteCertificateAuthorityAssociationOperation(),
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
    /** Lists the resource associations for a service-affiliated private certificate authority (CA). Each entry pairs the private CA with an associated Amazon Web Services resource. The results can be paginated. This call returns one page. Use listCertificateAuthorityAssociationsPages to read subsequent pages. */
    listCertificateAuthorityAssociations: bindOperation(
      listCertificateAuthorityAssociationsOperationDefinition,
    ),
    /** Lists the replicas of a multi-Region private certificate authority (CA). Call this operation in the Region of the primary CA, and specify the ARN of the primary CA. The response does not include deleted replicas. We recommend using pagination to ensure that the operation returns quickly and successfully. To retrieve additional replicas, use the NextToken value from the response in a subsequent request. This call returns one page. Use listCertificateAuthorityReplicasPages to read subsequent pages. */
    listCertificateAuthorityReplicas: bindOperation(
      listCertificateAuthorityReplicasOperationDefinition,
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
    tagCertificateAuthority: bindOperation(tagCertificateAuthorityOperation()),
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
    listCertificateAuthorityAssociationsPages: bindOperationPages(
      listCertificateAuthorityAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCertificateAuthorityReplicasPages: bindOperationPages(
      listCertificateAuthorityReplicasOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPermissionsPages: bindOperationPages(
      listPermissionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsPages: bindOperationPages(listTagsOperationDefinition),
  };
});
