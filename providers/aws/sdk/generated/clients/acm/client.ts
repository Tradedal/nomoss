import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const acmService: AwsServiceDefinition = {
  service: "com.amazonaws.acm#CertificateManager",
  version: "2015-12-08",
  protocol: "awsJson1_1",
  signingName: "acm",
  routes: [
    {
      operations: [
        "AddTagsToCertificate",
        "DeleteCertificate",
        "DescribeCertificate",
        "ExportCertificate",
        "GetAccountConfiguration",
        "GetCertificate",
        "ImportCertificate",
        "ListCertificateDomainValidations",
        "ListCertificates",
        "ListTagsForCertificate",
        "ListTagsForResource",
        "PutAccountConfiguration",
        "RemoveTagsFromCertificate",
        "RenewCertificate",
        "RequestCertificate",
        "ResendValidationEmail",
        "RevokeCertificate",
        "SearchCertificates",
        "TagResource",
        "UntagResource",
        "UpdateCertificateOptions",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://acm.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://acm.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://acm.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://acm.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://acm.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://acm.{region}.amazonaws.eu",
          },
        ],
        fips: [
          {
            locations: ["aws"],
            url: "https://acm-fips.{region}.amazonaws.com",
          },
          {
            locations: ["aws-us-gov"],
            url: "https://acm.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://acm-fips.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://acm-fips.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://acm-fips.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://acm-fips.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://acm-fips.{region}.amazonaws.eu",
          },
        ],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://acm.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://acm.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://acm.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://acm.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://acm.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://acm.{region}.api.amazonwebservices.eu",
          },
        ],
        fipsDualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://acm-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://acm-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://acm-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://acm-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://acm-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://acm-fips.{region}.api.amazonwebservices.eu",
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
        customFips: [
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
        customDualStack: [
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
        customFipsDualStack: [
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
    },
    {
      operations: [
        "CreateAcmeDomainValidation",
        "CreateAcmeEndpoint",
        "CreateAcmeExternalAccountBinding",
        "DeleteAcmeDomainValidation",
        "DeleteAcmeEndpoint",
        "DeleteAcmeExternalAccountBinding",
        "DescribeAcmeAccount",
        "DescribeAcmeDomainValidation",
        "DescribeAcmeEndpoint",
        "DescribeAcmeExternalAccountBinding",
        "GetAcmeExternalAccountBindingCredentials",
        "ListAcmeAccounts",
        "ListAcmeDomainValidations",
        "ListAcmeEndpoints",
        "ListAcmeExternalAccountBindings",
        "RevokeAcmeAccount",
        "RevokeAcmeExternalAccountBinding",
        "UpdateAcmeDomainValidation",
        "UpdateAcmeEndpoint",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://acm-acme.{region}.api.aws",
          },
        ],
        fips: [],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://acm-acme.{region}.api.aws",
          },
        ],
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
        customFips: [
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
        customDualStack: [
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
        customFipsDualStack: [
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
    },
  ],
};

const acmErrorInvalidArnException = {
  name: "InvalidArnException",
  retryable: null,
  schema: Schemas.InvalidArnException,
};

const acmErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas.InvalidParameterException,
};

const acmErrorInvalidTagException = {
  name: "InvalidTagException",
  retryable: null,
  schema: Schemas.InvalidTagException,
};

const acmErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const acmErrorTagPolicyException = {
  name: "TagPolicyException",
  retryable: null,
  schema: Schemas.TagPolicyException,
};

const acmErrorThrottlingException = {
  name: "ThrottlingException",
  code: "Throttling",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const acmErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas.TooManyTagsException,
};

const acmErrorValidationException = {
  name: "ValidationException",
  code: "ValidationError",
  retryable: null,
  schema: Schemas.ValidationException,
};

const acmErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const acmErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
};

const acmErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDenied",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const acmErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas.InternalServerException,
};

const acmErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas.ResourceInUseException,
};

const acmErrorRequestInProgressException = {
  name: "RequestInProgressException",
  retryable: null,
  schema: Schemas.RequestInProgressException,
};

const acmErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const acmErrorInvalidArgsException = {
  name: "InvalidArgsException",
  retryable: null,
  schema: Schemas.InvalidArgsException,
};

const acmErrorInvalidDomainValidationOptionsException = {
  name: "InvalidDomainValidationOptionsException",
  retryable: null,
  schema: Schemas.InvalidDomainValidationOptionsException,
};

const acmErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: Schemas.InvalidStateException,
};

const addTagsToCertificateOperation = () =>
  ({
    name: "AddTagsToCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.AddTagsToCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AddTagsToCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AddTagsToCertificateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorInvalidArnException,
      acmErrorInvalidParameterException,
      acmErrorInvalidTagException,
      acmErrorResourceNotFoundException,
      acmErrorTagPolicyException,
      acmErrorThrottlingException,
      acmErrorTooManyTagsException,
      acmErrorValidationException,
    ],
  }) as const;

const createAcmeDomainValidationOperation = () =>
  ({
    name: "CreateAcmeDomainValidation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.CreateAcmeDomainValidation",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas.CreateAcmeDomainValidationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateAcmeDomainValidationRequest,
    output: Schemas.CreateAcmeDomainValidationResponse,
    errors: [
      acmErrorConflictException,
      acmErrorResourceNotFoundException,
      acmErrorServiceQuotaExceededException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const createAcmeEndpointOperation = () =>
  ({
    name: "CreateAcmeEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.CreateAcmeEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas.CreateAcmeEndpointRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateAcmeEndpointRequest,
    output: Schemas.CreateAcmeEndpointResponse,
    errors: [
      acmErrorConflictException,
      acmErrorServiceQuotaExceededException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const createAcmeExternalAccountBindingOperation = () =>
  ({
    name: "CreateAcmeExternalAccountBinding",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.CreateAcmeExternalAccountBinding",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas.CreateAcmeExternalAccountBindingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateAcmeExternalAccountBindingRequest,
    output: Schemas.CreateAcmeExternalAccountBindingResponse,
    errors: [
      acmErrorConflictException,
      acmErrorResourceNotFoundException,
      acmErrorServiceQuotaExceededException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const deleteAcmeDomainValidationOperation = () =>
  ({
    name: "DeleteAcmeDomainValidation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.DeleteAcmeDomainValidation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteAcmeDomainValidationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteAcmeDomainValidationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorConflictException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const deleteAcmeEndpointOperation = () =>
  ({
    name: "DeleteAcmeEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.DeleteAcmeEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteAcmeEndpointRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteAcmeEndpointRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorConflictException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const deleteAcmeExternalAccountBindingOperation = () =>
  ({
    name: "DeleteAcmeExternalAccountBinding",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.DeleteAcmeExternalAccountBinding",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteAcmeExternalAccountBindingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteAcmeExternalAccountBindingRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const deleteCertificateOperation = () =>
  ({
    name: "DeleteCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.DeleteCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteCertificateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorConflictException,
      acmErrorInvalidArnException,
      acmErrorResourceInUseException,
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
    ],
  }) as const;

const describeAcmeAccountOperation = () =>
  ({
    name: "DescribeAcmeAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.DescribeAcmeAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeAcmeAccountRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAcmeAccountRequest,
    output: Schemas.DescribeAcmeAccountResponse,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const describeAcmeDomainValidationOperation = () =>
  ({
    name: "DescribeAcmeDomainValidation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.DescribeAcmeDomainValidation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeAcmeDomainValidationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAcmeDomainValidationRequest,
    output: Schemas.DescribeAcmeDomainValidationResponse,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const describeAcmeEndpointOperation = () =>
  ({
    name: "DescribeAcmeEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.DescribeAcmeEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeAcmeEndpointRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAcmeEndpointRequest,
    output: Schemas.DescribeAcmeEndpointResponse,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const describeAcmeExternalAccountBindingOperation = () =>
  ({
    name: "DescribeAcmeExternalAccountBinding",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.DescribeAcmeExternalAccountBinding",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeAcmeExternalAccountBindingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAcmeExternalAccountBindingRequest,
    output: Schemas.DescribeAcmeExternalAccountBindingResponse,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const describeCertificateOperation = () =>
  ({
    name: "DescribeCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.DescribeCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeCertificateRequest,
    output: Schemas.DescribeCertificateResponse,
    errors: [
      acmErrorInvalidArnException,
      acmErrorResourceNotFoundException,
      acmErrorValidationException,
    ],
  }) as const;

const exportCertificateOperation = () =>
  ({
    name: "ExportCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ExportCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ExportCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ExportCertificateRequest,
    output: Schemas.ExportCertificateResponse,
    errors: [
      acmErrorInvalidArnException,
      acmErrorRequestInProgressException,
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
    ],
  }) as const;

const getAccountConfigurationOperation = () =>
  ({
    name: "GetAccountConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.GetAccountConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.Unit.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.Unit,
    output: Schemas.GetAccountConfigurationResponse,
    errors: [acmErrorThrottlingException, acmErrorAccessDeniedException],
  }) as const;

const getAcmeExternalAccountBindingCredentialsOperation = () =>
  ({
    name: "GetAcmeExternalAccountBindingCredentials",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CertificateManager.GetAcmeExternalAccountBindingCredentials",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetAcmeExternalAccountBindingCredentialsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetAcmeExternalAccountBindingCredentialsRequest,
    output: Schemas.GetAcmeExternalAccountBindingCredentialsResponse,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const getCertificateOperation = () =>
  ({
    name: "GetCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.GetCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetCertificateRequest,
    output: Schemas.GetCertificateResponse,
    errors: [
      acmErrorInvalidArnException,
      acmErrorRequestInProgressException,
      acmErrorResourceNotFoundException,
      acmErrorValidationException,
    ],
  }) as const;

const importCertificateOperation = () =>
  ({
    name: "ImportCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ImportCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ImportCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ImportCertificateRequest,
    output: Schemas.ImportCertificateResponse,
    errors: [
      acmErrorConflictException,
      acmErrorInvalidArnException,
      acmErrorInvalidParameterException,
      acmErrorInvalidTagException,
      acmErrorLimitExceededException,
      acmErrorResourceNotFoundException,
      acmErrorTagPolicyException,
      acmErrorTooManyTagsException,
      acmErrorValidationException,
    ],
  }) as const;

const listAcmeAccountsOperation = () =>
  ({
    name: "ListAcmeAccounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ListAcmeAccounts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListAcmeAccountsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAcmeAccountsRequest,
    output: Schemas.ListAcmeAccountsResponse,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const listAcmeDomainValidationsOperation = () =>
  ({
    name: "ListAcmeDomainValidations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ListAcmeDomainValidations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListAcmeDomainValidationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAcmeDomainValidationsRequest,
    output: Schemas.ListAcmeDomainValidationsResponse,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const listAcmeEndpointsOperation = () =>
  ({
    name: "ListAcmeEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ListAcmeEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListAcmeEndpointsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAcmeEndpointsRequest,
    output: Schemas.ListAcmeEndpointsResponse,
    errors: [
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const listAcmeExternalAccountBindingsOperation = () =>
  ({
    name: "ListAcmeExternalAccountBindings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ListAcmeExternalAccountBindings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListAcmeExternalAccountBindingsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAcmeExternalAccountBindingsRequest,
    output: Schemas.ListAcmeExternalAccountBindingsResponse,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const listCertificateDomainValidationsOperation = () =>
  ({
    name: "ListCertificateDomainValidations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ListCertificateDomainValidations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListCertificateDomainValidationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListCertificateDomainValidationsRequest,
    output: Schemas.ListCertificateDomainValidationsResponse,
    errors: [
      acmErrorInvalidArgsException,
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorAccessDeniedException,
    ],
  }) as const;

const listCertificatesOperation = () =>
  ({
    name: "ListCertificates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ListCertificates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListCertificatesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListCertificatesRequest,
    output: Schemas.ListCertificatesResponse,
    errors: [acmErrorInvalidArgsException, acmErrorValidationException],
  }) as const;

const listTagsForCertificateOperation = () =>
  ({
    name: "ListTagsForCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ListTagsForCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListTagsForCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForCertificateRequest,
    output: Schemas.ListTagsForCertificateResponse,
    errors: [
      acmErrorInvalidArnException,
      acmErrorResourceNotFoundException,
      acmErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponse,
    errors: [acmErrorResourceNotFoundException, acmErrorValidationException],
  }) as const;

const putAccountConfigurationOperation = () =>
  ({
    name: "PutAccountConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.PutAccountConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutAccountConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutAccountConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorConflictException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
    ],
  }) as const;

const removeTagsFromCertificateOperation = () =>
  ({
    name: "RemoveTagsFromCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.RemoveTagsFromCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RemoveTagsFromCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RemoveTagsFromCertificateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorInvalidArnException,
      acmErrorInvalidParameterException,
      acmErrorInvalidTagException,
      acmErrorResourceNotFoundException,
      acmErrorTagPolicyException,
      acmErrorThrottlingException,
      acmErrorValidationException,
    ],
  }) as const;

const renewCertificateOperation = () =>
  ({
    name: "RenewCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.RenewCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RenewCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RenewCertificateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorInvalidArnException,
      acmErrorRequestInProgressException,
      acmErrorResourceNotFoundException,
      acmErrorValidationException,
    ],
  }) as const;

const requestCertificateOperation = () =>
  ({
    name: "RequestCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.RequestCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RequestCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RequestCertificateRequest,
    output: Schemas.RequestCertificateResponse,
    errors: [
      acmErrorInvalidArnException,
      acmErrorInvalidDomainValidationOptionsException,
      acmErrorInvalidParameterException,
      acmErrorInvalidTagException,
      acmErrorLimitExceededException,
      acmErrorTagPolicyException,
      acmErrorTooManyTagsException,
    ],
  }) as const;

const resendValidationEmailOperation = () =>
  ({
    name: "ResendValidationEmail",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ResendValidationEmail",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ResendValidationEmailRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ResendValidationEmailRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorInvalidArnException,
      acmErrorInvalidDomainValidationOptionsException,
      acmErrorInvalidStateException,
      acmErrorResourceNotFoundException,
      acmErrorValidationException,
    ],
  }) as const;

const revokeAcmeAccountOperation = () =>
  ({
    name: "RevokeAcmeAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.RevokeAcmeAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RevokeAcmeAccountRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RevokeAcmeAccountRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorConflictException,
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const revokeAcmeExternalAccountBindingOperation = () =>
  ({
    name: "RevokeAcmeExternalAccountBinding",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.RevokeAcmeExternalAccountBinding",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RevokeAcmeExternalAccountBindingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RevokeAcmeExternalAccountBindingRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorConflictException,
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const revokeCertificateOperation = () =>
  ({
    name: "RevokeCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.RevokeCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RevokeCertificateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RevokeCertificateRequest,
    output: Schemas.RevokeCertificateResponse,
    errors: [
      acmErrorConflictException,
      acmErrorInvalidArnException,
      acmErrorResourceInUseException,
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
    ],
  }) as const;

const searchCertificatesOperation = () =>
  ({
    name: "SearchCertificates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.SearchCertificates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.SearchCertificatesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SearchCertificatesRequest,
    output: Schemas.SearchCertificatesResponse,
    errors: [
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorServiceQuotaExceededException,
      acmErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UntagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [acmErrorResourceNotFoundException, acmErrorValidationException],
  }) as const;

const updateAcmeDomainValidationOperation = () =>
  ({
    name: "UpdateAcmeDomainValidation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.UpdateAcmeDomainValidation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateAcmeDomainValidationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateAcmeDomainValidationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorConflictException,
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const updateAcmeEndpointOperation = () =>
  ({
    name: "UpdateAcmeEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.UpdateAcmeEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateAcmeEndpointRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateAcmeEndpointRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorConflictException,
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const updateCertificateOptionsOperation = () =>
  ({
    name: "UpdateCertificateOptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.UpdateCertificateOptions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateCertificateOptionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateCertificateOptionsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorConflictException,
      acmErrorInvalidArnException,
      acmErrorInvalidStateException,
      acmErrorLimitExceededException,
      acmErrorResourceNotFoundException,
      acmErrorValidationException,
    ],
  }) as const;

/** Adds one or more tags to an ACM certificate. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. You specify the certificate on input by its Amazon Resource Name (ARN). You specify the tag by using a key-value pair. Success means AWS accepted the request. */
export const makeAddTagsToCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(addTagsToCertificateOperation()),
  );

/** Creates a domain validation for an ACME endpoint. Domain validations authorize the endpoint to issue certificates for specified domain names. You configure prevalidation to prove domain ownership. */
export const makeCreateAcmeDomainValidation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(createAcmeDomainValidationOperation()),
  );

/** Creates an ACME endpoint, which is a managed ACME server with a unique endpoint URL. After creation, ACME clients can use the endpoint URL to automate certificate issuance using the ACME protocol. */
export const makeCreateAcmeEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(createAcmeEndpointOperation()),
  );

/** Creates an external account binding (EAB) for an ACME endpoint. An EAB provides credentials that authorize an ACME client to register an account with the endpoint. Each EAB is associated with an IAM role that controls what certificate operations the ACME client can perform. */
export const makeCreateAcmeExternalAccountBinding = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(createAcmeExternalAccountBindingOperation()),
  );

/** Deletes a domain validation. After deletion, the ACME endpoint can no longer issue certificates for the associated domain. Success means AWS accepted the request. */
export const makeDeleteAcmeDomainValidation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(deleteAcmeDomainValidationOperation()),
  );

/** Deletes an ACME endpoint. After deletion, the endpoint URL is no longer accessible and ACME clients cannot issue certificates through it. Any existing external account bindings and domain validations associated with the endpoint are also deleted. Success means AWS accepted the request. */
export const makeDeleteAcmeEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(deleteAcmeEndpointOperation()),
  );

/** Deletes an external account binding. Previously fetched credentials for this binding will no longer be usable for account registration. A deleted binding cannot be recovered. Success means AWS accepted the request. */
export const makeDeleteAcmeExternalAccountBinding = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(deleteAcmeExternalAccountBindingOperation()),
  );

/** Deletes a certificate and its associated private key. If this action succeeds, the certificate is not available for use by Amazon Web Services services integrated with ACM. Deleting a certificate is eventually consistent. The may be a short delay before the certificate no longer appears in the list that can be displayed by calling the ListCertificates action or be retrieved by calling the GetCertificate action. Success means AWS accepted the request. */
export const makeDeleteCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(deleteCertificateOperation()),
  );

/** Returns detailed metadata about the specified ACME account, including its status, public key thumbprint, and associated external account binding. */
export const makeDescribeAcmeAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(describeAcmeAccountOperation()),
  );

/** Returns detailed metadata about the specified domain validation, including its status, domain scope, and DNS resource records required for validation. */
export const makeDescribeAcmeDomainValidation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(describeAcmeDomainValidationOperation()),
  );

/** Returns detailed metadata about the specified ACME endpoint, including its status, URL, authorization behavior, and certificate authority configuration. */
export const makeDescribeAcmeEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(describeAcmeEndpointOperation()),
  );

/** Returns detailed metadata about the specified external account binding, including the associated IAM role, expiration time, and usage history. */
export const makeDescribeAcmeExternalAccountBinding = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(
      describeAcmeExternalAccountBindingOperation(),
    ),
  );

/** Returns detailed metadata about the specified ACM certificate. */
export const makeDescribeCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(describeCertificateOperation()),
  );

/** Exports a private certificate issued by a private certificate authority (CA) or a public certificate for use anywhere. The exported file contains the certificate, the certificate chain, and the encrypted private key associated with the public key that is embedded in the certificate. For security, you must assign a passphrase for the private key when exporting it. */
export const makeExportCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(exportCertificateOperation()),
  );

/** Returns the account configuration options associated with an Amazon Web Services account. */
export const makeGetAccountConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(getAccountConfigurationOperation()),
  );

/** Retrieves the key ID and MAC key credentials for an external account binding. These credentials are used by ACME clients during account registration to bind to the endpoint. */
export const makeGetAcmeExternalAccountBindingCredentials = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(
      getAcmeExternalAccountBindingCredentialsOperation(),
    ),
  );

/** Retrieves a certificate and its certificate chain. The certificate may be either a public or private certificate issued using the ACM RequestCertificate action, or a certificate imported into ACM using the ImportCertificate action. The chain consists of the certificate of the issuing CA and the intermediate certificates of any other subordinate CAs. All of the certificates are base64 encoded. You can use OpenSSL to decode the certificates and inspect individual fields. */
export const makeGetCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(getCertificateOperation()),
  );

/** Imports a certificate into Certificate Manager (ACM) to use with services that are integrated with ACM. Note that integrated services allow only certificate types and keys they support to be associated with their resources. Further, their support differs depending on whether the certificate is imported into IAM or into ACM. For more information, see the documentation for each service. For more information about importing certificates into ACM, see Importing Certificates in the Certificate Manager User Guide. */
export const makeImportCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(importCertificateOperation()),
  );

/** Retrieves a list of ACME accounts registered with the specified ACME endpoint. ACME accounts are created when clients use external account binding credentials to register. This call returns one page. Use listAcmeAccountsPages to read subsequent pages. */
export const makeListAcmeAccounts = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(listAcmeAccountsOperation()),
  );

/** Retrieves a list of domain validations for the specified ACME endpoint. This call returns one page. Use listAcmeDomainValidationsPages to read subsequent pages. */
export const makeListAcmeDomainValidations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(listAcmeDomainValidationsOperation()),
  );

/** Retrieves a list of ACME endpoints in your account. Use this operation to view all configured ACME endpoints and their current status. This call returns one page. Use listAcmeEndpointsPages to read subsequent pages. */
export const makeListAcmeEndpoints = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(listAcmeEndpointsOperation()),
  );

/** Retrieves a list of external account bindings for the specified ACME endpoint. This call returns one page. Use listAcmeExternalAccountBindingsPages to read subsequent pages. */
export const makeListAcmeExternalAccountBindings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(listAcmeExternalAccountBindingsOperation()),
  );

/** Returns per-domain validation summaries for an ACM certificate. Each summary includes the domain name, the active validation configuration, and the requested validation configuration when a validation method migration is in progress. You can use the results to monitor the progress of an email-to-DNS validation migration and to retrieve the CNAME records required for DNS validation. This call returns one page. Use listCertificateDomainValidationsPages to read subsequent pages. */
export const makeListCertificateDomainValidations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(listCertificateDomainValidationsOperation()),
  );

/** Retrieves a list of certificate ARNs and domain names. You can request that only certificates that match a specific status be listed. You can also filter by specific attributes of the certificate. Default filtering returns only RSA_2048 certificates. For more information, see Filters. This call returns one page. Use listCertificatesPages to read subsequent pages. */
export const makeListCertificates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(listCertificatesOperation()),
  );

/** Lists the tags that have been applied to the ACM certificate. Use the certificate's Amazon Resource Name (ARN) to specify the certificate. To add a tag to an ACM certificate, use the AddTagsToCertificate action. To delete a tag, use the RemoveTagsFromCertificate action. */
export const makeListTagsForCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(listTagsForCertificateOperation()),
  );

/** Lists the tags associated with an ACM resource. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(listTagsForResourceOperation()),
  );

/** Adds or modifies account-level configurations in ACM. Success means AWS accepted the request. */
export const makePutAccountConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(putAccountConfigurationOperation()),
  );

/** Remove one or more tags from an ACM certificate. A tag consists of a key-value pair. If you do not specify the value portion of the tag when calling this function, the tag will be removed regardless of value. If you specify a value, the tag is removed only if it is associated with the specified value. Success means AWS accepted the request. */
export const makeRemoveTagsFromCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(removeTagsFromCertificateOperation()),
  );

/** Renews an eligible ACM certificate. In order to renew your Amazon Web Services Private CA certificates with ACM, you must first grant the ACM service principal permission to do so. For more information, see Testing Managed Renewal in the ACM User Guide. Success means AWS accepted the request. */
export const makeRenewCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(renewCertificateOperation()),
  );

/** Requests an ACM certificate for use with other Amazon Web Services services. To request an ACM certificate, you must specify a fully qualified domain name (FQDN) in the DomainName parameter. You can also specify additional FQDNs in the SubjectAlternativeNames parameter. */
export const makeRequestCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(requestCertificateOperation()),
  );

/** Resends the email that requests domain ownership validation. The domain owner or an authorized representative must approve the ACM certificate before it can be issued. The certificate can be approved by clicking a link in the mail to navigate to the Amazon certificate approval website and then clicking I Approve. However, the validation email can be blocked by spam filters. Therefore, if you do not receive the original mail, you can request that the mail be resent within 72 hours of requesting the ACM certificate. If more than 72 hours have elapsed since your original request or since your last attempt to resend validation mail, you must request a new certificate. For more information about setting up your contact email addresses, see Configure Email for your Domain. Success means AWS accepted the request. */
export const makeResendValidationEmail = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(resendValidationEmailOperation()),
  );

/** Revokes an ACME account, preventing it from requesting or revoking certificates. This operation is irreversible. Success means AWS accepted the request. */
export const makeRevokeAcmeAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(revokeAcmeAccountOperation()),
  );

/** Revokes an external account binding, preventing new ACME accounts from being registered using this binding. Existing ACME accounts that were previously registered using the binding are not affected and must be revoked separately. Success means AWS accepted the request. */
export const makeRevokeAcmeExternalAccountBinding = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(revokeAcmeExternalAccountBindingOperation()),
  );

/** Revokes a public ACM certificate. You can only revoke certificates that have been previously exported. */
export const makeRevokeCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(revokeCertificateOperation()),
  );

/** Retrieves a list of certificates matching search criteria. You can filter certificates by X.509 attributes and ACM specific properties like certificate status, type and renewal eligibility. This operation provides more flexible filtering than ListCertificates by supporting complex filter statements. This call returns one page. Use searchCertificatesPages to read subsequent pages. */
export const makeSearchCertificates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(searchCertificatesOperation()),
  );

/** Adds one or more tags to an ACM resource. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(tagResourceOperation()),
  );

/** Removes one or more tags from an ACM resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(untagResourceOperation()),
  );

/** Updates the prevalidation configuration of an existing domain validation. Success means AWS accepted the request. */
export const makeUpdateAcmeDomainValidation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(updateAcmeDomainValidationOperation()),
  );

/** Updates the configuration of an existing ACME endpoint. You can change the authorization behavior, contact requirement, or certificate authority settings. Success means AWS accepted the request. */
export const makeUpdateAcmeEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(updateAcmeEndpointOperation()),
  );

/** Updates certificate options. You can use this operation to change the domain validation method or specify whether to export your certificate. For more information, see Migrate from email to DNS validation and Certificate Manager Exportable Managed Certificates. Success means AWS accepted the request. */
export const makeUpdateCertificateOptions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(acmService)(updateCertificateOptionsOperation()),
  );

/** The makeACMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeACMClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(acmService);
  const bindOperationPages = aws.bindOperationPages(acmService);
  const listAcmeAccountsOperationDefinition = listAcmeAccountsOperation();
  const listAcmeDomainValidationsOperationDefinition =
    listAcmeDomainValidationsOperation();
  const listAcmeEndpointsOperationDefinition = listAcmeEndpointsOperation();
  const listAcmeExternalAccountBindingsOperationDefinition =
    listAcmeExternalAccountBindingsOperation();
  const listCertificateDomainValidationsOperationDefinition =
    listCertificateDomainValidationsOperation();
  const listCertificatesOperationDefinition = listCertificatesOperation();
  const searchCertificatesOperationDefinition = searchCertificatesOperation();
  return {
    /** Adds one or more tags to an ACM certificate. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. You specify the certificate on input by its Amazon Resource Name (ARN). You specify the tag by using a key-value pair. Success means AWS accepted the request. */
    addTagsToCertificate: bindOperation(addTagsToCertificateOperation()),
    /** Creates a domain validation for an ACME endpoint. Domain validations authorize the endpoint to issue certificates for specified domain names. You configure prevalidation to prove domain ownership. */
    createAcmeDomainValidation: bindOperation(
      createAcmeDomainValidationOperation(),
    ),
    /** Creates an ACME endpoint, which is a managed ACME server with a unique endpoint URL. After creation, ACME clients can use the endpoint URL to automate certificate issuance using the ACME protocol. */
    createAcmeEndpoint: bindOperation(createAcmeEndpointOperation()),
    /** Creates an external account binding (EAB) for an ACME endpoint. An EAB provides credentials that authorize an ACME client to register an account with the endpoint. Each EAB is associated with an IAM role that controls what certificate operations the ACME client can perform. */
    createAcmeExternalAccountBinding: bindOperation(
      createAcmeExternalAccountBindingOperation(),
    ),
    /** Deletes a domain validation. After deletion, the ACME endpoint can no longer issue certificates for the associated domain. Success means AWS accepted the request. */
    deleteAcmeDomainValidation: bindOperation(
      deleteAcmeDomainValidationOperation(),
    ),
    /** Deletes an ACME endpoint. After deletion, the endpoint URL is no longer accessible and ACME clients cannot issue certificates through it. Any existing external account bindings and domain validations associated with the endpoint are also deleted. Success means AWS accepted the request. */
    deleteAcmeEndpoint: bindOperation(deleteAcmeEndpointOperation()),
    /** Deletes an external account binding. Previously fetched credentials for this binding will no longer be usable for account registration. A deleted binding cannot be recovered. Success means AWS accepted the request. */
    deleteAcmeExternalAccountBinding: bindOperation(
      deleteAcmeExternalAccountBindingOperation(),
    ),
    /** Deletes a certificate and its associated private key. If this action succeeds, the certificate is not available for use by Amazon Web Services services integrated with ACM. Deleting a certificate is eventually consistent. The may be a short delay before the certificate no longer appears in the list that can be displayed by calling the ListCertificates action or be retrieved by calling the GetCertificate action. Success means AWS accepted the request. */
    deleteCertificate: bindOperation(deleteCertificateOperation()),
    /** Returns detailed metadata about the specified ACME account, including its status, public key thumbprint, and associated external account binding. */
    describeAcmeAccount: bindOperation(describeAcmeAccountOperation()),
    /** Returns detailed metadata about the specified domain validation, including its status, domain scope, and DNS resource records required for validation. */
    describeAcmeDomainValidation: bindOperation(
      describeAcmeDomainValidationOperation(),
    ),
    /** Returns detailed metadata about the specified ACME endpoint, including its status, URL, authorization behavior, and certificate authority configuration. */
    describeAcmeEndpoint: bindOperation(describeAcmeEndpointOperation()),
    /** Returns detailed metadata about the specified external account binding, including the associated IAM role, expiration time, and usage history. */
    describeAcmeExternalAccountBinding: bindOperation(
      describeAcmeExternalAccountBindingOperation(),
    ),
    /** Returns detailed metadata about the specified ACM certificate. */
    describeCertificate: bindOperation(describeCertificateOperation()),
    /** Exports a private certificate issued by a private certificate authority (CA) or a public certificate for use anywhere. The exported file contains the certificate, the certificate chain, and the encrypted private key associated with the public key that is embedded in the certificate. For security, you must assign a passphrase for the private key when exporting it. */
    exportCertificate: bindOperation(exportCertificateOperation()),
    /** Returns the account configuration options associated with an Amazon Web Services account. */
    getAccountConfiguration: bindOperation(getAccountConfigurationOperation()),
    /** Retrieves the key ID and MAC key credentials for an external account binding. These credentials are used by ACME clients during account registration to bind to the endpoint. */
    getAcmeExternalAccountBindingCredentials: bindOperation(
      getAcmeExternalAccountBindingCredentialsOperation(),
    ),
    /** Retrieves a certificate and its certificate chain. The certificate may be either a public or private certificate issued using the ACM RequestCertificate action, or a certificate imported into ACM using the ImportCertificate action. The chain consists of the certificate of the issuing CA and the intermediate certificates of any other subordinate CAs. All of the certificates are base64 encoded. You can use OpenSSL to decode the certificates and inspect individual fields. */
    getCertificate: bindOperation(getCertificateOperation()),
    /** Imports a certificate into Certificate Manager (ACM) to use with services that are integrated with ACM. Note that integrated services allow only certificate types and keys they support to be associated with their resources. Further, their support differs depending on whether the certificate is imported into IAM or into ACM. For more information, see the documentation for each service. For more information about importing certificates into ACM, see Importing Certificates in the Certificate Manager User Guide. */
    importCertificate: bindOperation(importCertificateOperation()),
    /** Retrieves a list of ACME accounts registered with the specified ACME endpoint. ACME accounts are created when clients use external account binding credentials to register. This call returns one page. Use listAcmeAccountsPages to read subsequent pages. */
    listAcmeAccounts: bindOperation(listAcmeAccountsOperationDefinition),
    /** Retrieves a list of domain validations for the specified ACME endpoint. This call returns one page. Use listAcmeDomainValidationsPages to read subsequent pages. */
    listAcmeDomainValidations: bindOperation(
      listAcmeDomainValidationsOperationDefinition,
    ),
    /** Retrieves a list of ACME endpoints in your account. Use this operation to view all configured ACME endpoints and their current status. This call returns one page. Use listAcmeEndpointsPages to read subsequent pages. */
    listAcmeEndpoints: bindOperation(listAcmeEndpointsOperationDefinition),
    /** Retrieves a list of external account bindings for the specified ACME endpoint. This call returns one page. Use listAcmeExternalAccountBindingsPages to read subsequent pages. */
    listAcmeExternalAccountBindings: bindOperation(
      listAcmeExternalAccountBindingsOperationDefinition,
    ),
    /** Returns per-domain validation summaries for an ACM certificate. Each summary includes the domain name, the active validation configuration, and the requested validation configuration when a validation method migration is in progress. You can use the results to monitor the progress of an email-to-DNS validation migration and to retrieve the CNAME records required for DNS validation. This call returns one page. Use listCertificateDomainValidationsPages to read subsequent pages. */
    listCertificateDomainValidations: bindOperation(
      listCertificateDomainValidationsOperationDefinition,
    ),
    /** Retrieves a list of certificate ARNs and domain names. You can request that only certificates that match a specific status be listed. You can also filter by specific attributes of the certificate. Default filtering returns only RSA_2048 certificates. For more information, see Filters. This call returns one page. Use listCertificatesPages to read subsequent pages. */
    listCertificates: bindOperation(listCertificatesOperationDefinition),
    /** Lists the tags that have been applied to the ACM certificate. Use the certificate's Amazon Resource Name (ARN) to specify the certificate. To add a tag to an ACM certificate, use the AddTagsToCertificate action. To delete a tag, use the RemoveTagsFromCertificate action. */
    listTagsForCertificate: bindOperation(listTagsForCertificateOperation()),
    /** Lists the tags associated with an ACM resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Adds or modifies account-level configurations in ACM. Success means AWS accepted the request. */
    putAccountConfiguration: bindOperation(putAccountConfigurationOperation()),
    /** Remove one or more tags from an ACM certificate. A tag consists of a key-value pair. If you do not specify the value portion of the tag when calling this function, the tag will be removed regardless of value. If you specify a value, the tag is removed only if it is associated with the specified value. Success means AWS accepted the request. */
    removeTagsFromCertificate: bindOperation(
      removeTagsFromCertificateOperation(),
    ),
    /** Renews an eligible ACM certificate. In order to renew your Amazon Web Services Private CA certificates with ACM, you must first grant the ACM service principal permission to do so. For more information, see Testing Managed Renewal in the ACM User Guide. Success means AWS accepted the request. */
    renewCertificate: bindOperation(renewCertificateOperation()),
    /** Requests an ACM certificate for use with other Amazon Web Services services. To request an ACM certificate, you must specify a fully qualified domain name (FQDN) in the DomainName parameter. You can also specify additional FQDNs in the SubjectAlternativeNames parameter. */
    requestCertificate: bindOperation(requestCertificateOperation()),
    /** Resends the email that requests domain ownership validation. The domain owner or an authorized representative must approve the ACM certificate before it can be issued. The certificate can be approved by clicking a link in the mail to navigate to the Amazon certificate approval website and then clicking I Approve. However, the validation email can be blocked by spam filters. Therefore, if you do not receive the original mail, you can request that the mail be resent within 72 hours of requesting the ACM certificate. If more than 72 hours have elapsed since your original request or since your last attempt to resend validation mail, you must request a new certificate. For more information about setting up your contact email addresses, see Configure Email for your Domain. Success means AWS accepted the request. */
    resendValidationEmail: bindOperation(resendValidationEmailOperation()),
    /** Revokes an ACME account, preventing it from requesting or revoking certificates. This operation is irreversible. Success means AWS accepted the request. */
    revokeAcmeAccount: bindOperation(revokeAcmeAccountOperation()),
    /** Revokes an external account binding, preventing new ACME accounts from being registered using this binding. Existing ACME accounts that were previously registered using the binding are not affected and must be revoked separately. Success means AWS accepted the request. */
    revokeAcmeExternalAccountBinding: bindOperation(
      revokeAcmeExternalAccountBindingOperation(),
    ),
    /** Revokes a public ACM certificate. You can only revoke certificates that have been previously exported. */
    revokeCertificate: bindOperation(revokeCertificateOperation()),
    /** Retrieves a list of certificates matching search criteria. You can filter certificates by X.509 attributes and ACM specific properties like certificate status, type and renewal eligibility. This operation provides more flexible filtering than ListCertificates by supporting complex filter statements. This call returns one page. Use searchCertificatesPages to read subsequent pages. */
    searchCertificates: bindOperation(searchCertificatesOperationDefinition),
    /** Adds one or more tags to an ACM resource. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes one or more tags from an ACM resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the prevalidation configuration of an existing domain validation. Success means AWS accepted the request. */
    updateAcmeDomainValidation: bindOperation(
      updateAcmeDomainValidationOperation(),
    ),
    /** Updates the configuration of an existing ACME endpoint. You can change the authorization behavior, contact requirement, or certificate authority settings. Success means AWS accepted the request. */
    updateAcmeEndpoint: bindOperation(updateAcmeEndpointOperation()),
    /** Updates certificate options. You can use this operation to change the domain validation method or specify whether to export your certificate. For more information, see Migrate from email to DNS validation and Certificate Manager Exportable Managed Certificates. Success means AWS accepted the request. */
    updateCertificateOptions: bindOperation(
      updateCertificateOptionsOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAcmeAccountsPages: bindOperationPages(
      listAcmeAccountsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAcmeDomainValidationsPages: bindOperationPages(
      listAcmeDomainValidationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAcmeEndpointsPages: bindOperationPages(
      listAcmeEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAcmeExternalAccountBindingsPages: bindOperationPages(
      listAcmeExternalAccountBindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCertificateDomainValidationsPages: bindOperationPages(
      listCertificateDomainValidationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCertificatesPages: bindOperationPages(
      listCertificatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchCertificatesPages: bindOperationPages(
      searchCertificatesOperationDefinition,
    ),
  };
});
