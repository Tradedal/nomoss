import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AccessDeniedException,
  AddTagsToCertificateRequest,
  ConflictException,
  CreateAcmeDomainValidationRequest,
  CreateAcmeDomainValidationResponse,
  CreateAcmeEndpointRequest,
  CreateAcmeEndpointResponse,
  CreateAcmeExternalAccountBindingRequest,
  CreateAcmeExternalAccountBindingResponse,
  DeleteAcmeDomainValidationRequest,
  DeleteAcmeEndpointRequest,
  DeleteAcmeExternalAccountBindingRequest,
  DeleteCertificateRequest,
  DescribeAcmeAccountRequest,
  DescribeAcmeAccountResponse,
  DescribeAcmeDomainValidationRequest,
  DescribeAcmeDomainValidationResponse,
  DescribeAcmeEndpointRequest,
  DescribeAcmeEndpointResponse,
  DescribeAcmeExternalAccountBindingRequest,
  DescribeAcmeExternalAccountBindingResponse,
  DescribeCertificateRequest,
  DescribeCertificateResponse,
  ExportCertificateRequest,
  ExportCertificateResponse,
  GetAccountConfigurationResponse,
  GetAcmeExternalAccountBindingCredentialsRequest,
  GetAcmeExternalAccountBindingCredentialsResponse,
  GetCertificateRequest,
  GetCertificateResponse,
  ImportCertificateRequest,
  ImportCertificateResponse,
  InternalServerException,
  InvalidArgsException,
  InvalidArnException,
  InvalidDomainValidationOptionsException,
  InvalidParameterException,
  InvalidStateException,
  InvalidTagException,
  LimitExceededException,
  ListAcmeAccountsRequest,
  ListAcmeAccountsResponse,
  ListAcmeDomainValidationsRequest,
  ListAcmeDomainValidationsResponse,
  ListAcmeEndpointsRequest,
  ListAcmeEndpointsResponse,
  ListAcmeExternalAccountBindingsRequest,
  ListAcmeExternalAccountBindingsResponse,
  ListCertificateDomainValidationsRequest,
  ListCertificateDomainValidationsResponse,
  ListCertificatesRequest,
  ListCertificatesResponse,
  ListTagsForCertificateRequest,
  ListTagsForCertificateResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  PutAccountConfigurationRequest,
  RemoveTagsFromCertificateRequest,
  RenewCertificateRequest,
  RequestCertificateRequest,
  RequestCertificateResponse,
  RequestInProgressException,
  ResendValidationEmailRequest,
  ResourceInUseException,
  ResourceNotFoundException,
  RevokeAcmeAccountRequest,
  RevokeAcmeExternalAccountBindingRequest,
  RevokeCertificateRequest,
  RevokeCertificateResponse,
  SearchCertificatesRequest,
  SearchCertificatesResponse,
  ServiceQuotaExceededException,
  TagPolicyException,
  TagResourceRequest,
  ThrottlingException,
  TooManyTagsException,
  Unit,
  UntagResourceRequest,
  UpdateAcmeDomainValidationRequest,
  UpdateAcmeEndpointRequest,
  UpdateCertificateOptionsRequest,
  ValidationException,
} from "./schemas.js";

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
      },
    },
  ],
};

const acmErrors = {
  InvalidArnException: {
    name: "InvalidArnException",
    retryable: null,
    schema: InvalidArnException,
  },
  InvalidParameterException: {
    name: "InvalidParameterException",
    retryable: null,
    schema: InvalidParameterException,
  },
  InvalidTagException: {
    name: "InvalidTagException",
    retryable: null,
    schema: InvalidTagException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    retryable: null,
    schema: ResourceNotFoundException,
  },
  TagPolicyException: {
    name: "TagPolicyException",
    retryable: null,
    schema: TagPolicyException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    code: "Throttling",
    retryable: null,
    schema: ThrottlingException,
  },
  TooManyTagsException: {
    name: "TooManyTagsException",
    retryable: null,
    schema: TooManyTagsException,
  },
  ValidationException: {
    name: "ValidationException",
    code: "ValidationError",
    retryable: null,
    schema: ValidationException,
  },
  ConflictException: {
    name: "ConflictException",
    retryable: null,
    schema: ConflictException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    retryable: null,
    schema: ServiceQuotaExceededException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    code: "AccessDenied",
    retryable: null,
    schema: AccessDeniedException,
  },
  InternalServerException: {
    name: "InternalServerException",
    retryable: {},
    schema: InternalServerException,
  },
  ResourceInUseException: {
    name: "ResourceInUseException",
    retryable: null,
    schema: ResourceInUseException,
  },
  RequestInProgressException: {
    name: "RequestInProgressException",
    retryable: null,
    schema: RequestInProgressException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    retryable: null,
    schema: LimitExceededException,
  },
  InvalidArgsException: {
    name: "InvalidArgsException",
    retryable: null,
    schema: InvalidArgsException,
  },
  InvalidDomainValidationOptionsException: {
    name: "InvalidDomainValidationOptionsException",
    retryable: null,
    schema: InvalidDomainValidationOptionsException,
  },
  InvalidStateException: {
    name: "InvalidStateException",
    retryable: null,
    schema: InvalidStateException,
  },
};

const addTagsToCertificateOperation = {
  name: "AddTagsToCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.AddTagsToCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: AddTagsToCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AddTagsToCertificateRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.InvalidArnException,
    acmErrors.InvalidParameterException,
    acmErrors.InvalidTagException,
    acmErrors.ResourceNotFoundException,
    acmErrors.TagPolicyException,
    acmErrors.ThrottlingException,
    acmErrors.TooManyTagsException,
    acmErrors.ValidationException,
  ],
} as const;

const createAcmeDomainValidationOperation = {
  name: "CreateAcmeDomainValidation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.CreateAcmeDomainValidation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["IdempotencyToken"],
  requestFields: {
    payload: CreateAcmeDomainValidationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateAcmeDomainValidationRequest,
  output: CreateAcmeDomainValidationResponse,
  errors: [
    acmErrors.ConflictException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ServiceQuotaExceededException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const createAcmeEndpointOperation = {
  name: "CreateAcmeEndpoint",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.CreateAcmeEndpoint",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["IdempotencyToken"],
  requestFields: {
    payload: CreateAcmeEndpointRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateAcmeEndpointRequest,
  output: CreateAcmeEndpointResponse,
  errors: [
    acmErrors.ConflictException,
    acmErrors.ServiceQuotaExceededException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const createAcmeExternalAccountBindingOperation = {
  name: "CreateAcmeExternalAccountBinding",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.CreateAcmeExternalAccountBinding",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["IdempotencyToken"],
  requestFields: {
    payload: CreateAcmeExternalAccountBindingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateAcmeExternalAccountBindingRequest,
  output: CreateAcmeExternalAccountBindingResponse,
  errors: [
    acmErrors.ConflictException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ServiceQuotaExceededException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const deleteAcmeDomainValidationOperation = {
  name: "DeleteAcmeDomainValidation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.DeleteAcmeDomainValidation",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: DeleteAcmeDomainValidationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteAcmeDomainValidationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.ConflictException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const deleteAcmeEndpointOperation = {
  name: "DeleteAcmeEndpoint",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.DeleteAcmeEndpoint",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: DeleteAcmeEndpointRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteAcmeEndpointRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.ConflictException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const deleteAcmeExternalAccountBindingOperation = {
  name: "DeleteAcmeExternalAccountBinding",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.DeleteAcmeExternalAccountBinding",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: DeleteAcmeExternalAccountBindingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteAcmeExternalAccountBindingRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const deleteCertificateOperation = {
  name: "DeleteCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.DeleteCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: DeleteCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteCertificateRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.ConflictException,
    acmErrors.InvalidArnException,
    acmErrors.ResourceInUseException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
  ],
} as const;

const describeAcmeAccountOperation = {
  name: "DescribeAcmeAccount",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.DescribeAcmeAccount",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: DescribeAcmeAccountRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeAcmeAccountRequest,
  output: DescribeAcmeAccountResponse,
  errors: [
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const describeAcmeDomainValidationOperation = {
  name: "DescribeAcmeDomainValidation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.DescribeAcmeDomainValidation",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: DescribeAcmeDomainValidationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeAcmeDomainValidationRequest,
  output: DescribeAcmeDomainValidationResponse,
  errors: [
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const describeAcmeEndpointOperation = {
  name: "DescribeAcmeEndpoint",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.DescribeAcmeEndpoint",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: DescribeAcmeEndpointRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeAcmeEndpointRequest,
  output: DescribeAcmeEndpointResponse,
  errors: [
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const describeAcmeExternalAccountBindingOperation = {
  name: "DescribeAcmeExternalAccountBinding",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.DescribeAcmeExternalAccountBinding",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: DescribeAcmeExternalAccountBindingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeAcmeExternalAccountBindingRequest,
  output: DescribeAcmeExternalAccountBindingResponse,
  errors: [
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const describeCertificateOperation = {
  name: "DescribeCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.DescribeCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: DescribeCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeCertificateRequest,
  output: DescribeCertificateResponse,
  errors: [
    acmErrors.InvalidArnException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ValidationException,
  ],
} as const;

const exportCertificateOperation = {
  name: "ExportCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.ExportCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: ExportCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ExportCertificateRequest,
  output: ExportCertificateResponse,
  errors: [
    acmErrors.InvalidArnException,
    acmErrors.RequestInProgressException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
  ],
} as const;

const getAccountConfigurationOperation = {
  name: "GetAccountConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.GetAccountConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Unit.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Unit,
  output: GetAccountConfigurationResponse,
  errors: [acmErrors.ThrottlingException, acmErrors.AccessDeniedException],
} as const;

const getAcmeExternalAccountBindingCredentialsOperation = {
  name: "GetAcmeExternalAccountBindingCredentials",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "CertificateManager.GetAcmeExternalAccountBindingCredentials",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: GetAcmeExternalAccountBindingCredentialsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetAcmeExternalAccountBindingCredentialsRequest,
  output: GetAcmeExternalAccountBindingCredentialsResponse,
  errors: [
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const getCertificateOperation = {
  name: "GetCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.GetCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: GetCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetCertificateRequest,
  output: GetCertificateResponse,
  errors: [
    acmErrors.InvalidArnException,
    acmErrors.RequestInProgressException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ValidationException,
  ],
} as const;

const importCertificateOperation = {
  name: "ImportCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.ImportCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: ImportCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ImportCertificateRequest,
  output: ImportCertificateResponse,
  errors: [
    acmErrors.ConflictException,
    acmErrors.InvalidArnException,
    acmErrors.InvalidParameterException,
    acmErrors.InvalidTagException,
    acmErrors.LimitExceededException,
    acmErrors.ResourceNotFoundException,
    acmErrors.TagPolicyException,
    acmErrors.TooManyTagsException,
    acmErrors.ValidationException,
  ],
} as const;

const listAcmeAccountsOperation = {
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
    payload: ListAcmeAccountsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAcmeAccountsRequest,
  output: ListAcmeAccountsResponse,
  errors: [
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const listAcmeDomainValidationsOperation = {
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
    payload: ListAcmeDomainValidationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAcmeDomainValidationsRequest,
  output: ListAcmeDomainValidationsResponse,
  errors: [
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const listAcmeEndpointsOperation = {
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
    payload: ListAcmeEndpointsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAcmeEndpointsRequest,
  output: ListAcmeEndpointsResponse,
  errors: [
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const listAcmeExternalAccountBindingsOperation = {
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
    payload: ListAcmeExternalAccountBindingsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAcmeExternalAccountBindingsRequest,
  output: ListAcmeExternalAccountBindingsResponse,
  errors: [
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const listCertificateDomainValidationsOperation = {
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
    payload: ListCertificateDomainValidationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListCertificateDomainValidationsRequest,
  output: ListCertificateDomainValidationsResponse,
  errors: [
    acmErrors.InvalidArgsException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.AccessDeniedException,
  ],
} as const;

const listCertificatesOperation = {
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
    payload: ListCertificatesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListCertificatesRequest,
  output: ListCertificatesResponse,
  errors: [acmErrors.InvalidArgsException, acmErrors.ValidationException],
} as const;

const listTagsForCertificateOperation = {
  name: "ListTagsForCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.ListTagsForCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: ListTagsForCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForCertificateRequest,
  output: ListTagsForCertificateResponse,
  errors: [
    acmErrors.InvalidArnException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ValidationException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: ListTagsForResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponse,
  errors: [acmErrors.ResourceNotFoundException, acmErrors.ValidationException],
} as const;

const putAccountConfigurationOperation = {
  name: "PutAccountConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.PutAccountConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: PutAccountConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutAccountConfigurationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.ConflictException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
  ],
} as const;

const removeTagsFromCertificateOperation = {
  name: "RemoveTagsFromCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.RemoveTagsFromCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: RemoveTagsFromCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RemoveTagsFromCertificateRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.InvalidArnException,
    acmErrors.InvalidParameterException,
    acmErrors.InvalidTagException,
    acmErrors.ResourceNotFoundException,
    acmErrors.TagPolicyException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
  ],
} as const;

const renewCertificateOperation = {
  name: "RenewCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.RenewCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: RenewCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RenewCertificateRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.InvalidArnException,
    acmErrors.RequestInProgressException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ValidationException,
  ],
} as const;

const requestCertificateOperation = {
  name: "RequestCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.RequestCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: RequestCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RequestCertificateRequest,
  output: RequestCertificateResponse,
  errors: [
    acmErrors.InvalidArnException,
    acmErrors.InvalidDomainValidationOptionsException,
    acmErrors.InvalidParameterException,
    acmErrors.InvalidTagException,
    acmErrors.LimitExceededException,
    acmErrors.TagPolicyException,
    acmErrors.TooManyTagsException,
  ],
} as const;

const resendValidationEmailOperation = {
  name: "ResendValidationEmail",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.ResendValidationEmail",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: ResendValidationEmailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ResendValidationEmailRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.InvalidArnException,
    acmErrors.InvalidDomainValidationOptionsException,
    acmErrors.InvalidStateException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ValidationException,
  ],
} as const;

const revokeAcmeAccountOperation = {
  name: "RevokeAcmeAccount",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.RevokeAcmeAccount",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: RevokeAcmeAccountRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RevokeAcmeAccountRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.ConflictException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const revokeAcmeExternalAccountBindingOperation = {
  name: "RevokeAcmeExternalAccountBinding",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.RevokeAcmeExternalAccountBinding",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: RevokeAcmeExternalAccountBindingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RevokeAcmeExternalAccountBindingRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.ConflictException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const revokeCertificateOperation = {
  name: "RevokeCertificate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.RevokeCertificate",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: RevokeCertificateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RevokeCertificateRequest,
  output: RevokeCertificateResponse,
  errors: [
    acmErrors.ConflictException,
    acmErrors.InvalidArnException,
    acmErrors.ResourceInUseException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
  ],
} as const;

const searchCertificatesOperation = {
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
    payload: SearchCertificatesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SearchCertificatesRequest,
  output: SearchCertificatesResponse,
  errors: [
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: TagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.ResourceNotFoundException,
    acmErrors.ServiceQuotaExceededException,
    acmErrors.ValidationException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [acmErrors.ResourceNotFoundException, acmErrors.ValidationException],
} as const;

const updateAcmeDomainValidationOperation = {
  name: "UpdateAcmeDomainValidation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.UpdateAcmeDomainValidation",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: UpdateAcmeDomainValidationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateAcmeDomainValidationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.ConflictException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const updateAcmeEndpointOperation = {
  name: "UpdateAcmeEndpoint",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.UpdateAcmeEndpoint",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: UpdateAcmeEndpointRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateAcmeEndpointRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.ConflictException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ThrottlingException,
    acmErrors.ValidationException,
    acmErrors.AccessDeniedException,
    acmErrors.InternalServerException,
  ],
} as const;

const updateCertificateOptionsOperation = {
  name: "UpdateCertificateOptions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CertificateManager.UpdateCertificateOptions",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: UpdateCertificateOptionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateCertificateOptionsRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    acmErrors.ConflictException,
    acmErrors.InvalidArnException,
    acmErrors.InvalidStateException,
    acmErrors.LimitExceededException,
    acmErrors.ResourceNotFoundException,
    acmErrors.ValidationException,
  ],
} as const;

/** The makeACMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeACMClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(acmService);
  const bindOperationPages = aws.bindOperationPages(acmService);
  return {
    /** Adds one or more tags to an ACM certificate. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. You specify the certificate on input by its Amazon Resource Name (ARN). You specify the tag by using a key-value pair. Success means AWS accepted the request. */
    addTagsToCertificate: bindOperation(addTagsToCertificateOperation),
    /** Creates a domain validation for an ACME endpoint. Domain validations authorize the endpoint to issue certificates for specified domain names. You configure prevalidation to prove domain ownership. */
    createAcmeDomainValidation: bindOperation(
      createAcmeDomainValidationOperation,
    ),
    /** Creates an ACME endpoint, which is a managed ACME server with a unique endpoint URL. After creation, ACME clients can use the endpoint URL to automate certificate issuance using the ACME protocol. */
    createAcmeEndpoint: bindOperation(createAcmeEndpointOperation),
    /** Creates an external account binding (EAB) for an ACME endpoint. An EAB provides credentials that authorize an ACME client to register an account with the endpoint. Each EAB is associated with an IAM role that controls what certificate operations the ACME client can perform. */
    createAcmeExternalAccountBinding: bindOperation(
      createAcmeExternalAccountBindingOperation,
    ),
    /** Deletes a domain validation. After deletion, the ACME endpoint can no longer issue certificates for the associated domain. Success means AWS accepted the request. */
    deleteAcmeDomainValidation: bindOperation(
      deleteAcmeDomainValidationOperation,
    ),
    /** Deletes an ACME endpoint. After deletion, the endpoint URL is no longer accessible and ACME clients cannot issue certificates through it. Any existing external account bindings and domain validations associated with the endpoint are also deleted. Success means AWS accepted the request. */
    deleteAcmeEndpoint: bindOperation(deleteAcmeEndpointOperation),
    /** Deletes an external account binding. Previously fetched credentials for this binding will no longer be usable for account registration. A deleted binding cannot be recovered. Success means AWS accepted the request. */
    deleteAcmeExternalAccountBinding: bindOperation(
      deleteAcmeExternalAccountBindingOperation,
    ),
    /** Deletes a certificate and its associated private key. If this action succeeds, the certificate is not available for use by Amazon Web Services services integrated with ACM. Deleting a certificate is eventually consistent. The may be a short delay before the certificate no longer appears in the list that can be displayed by calling the ListCertificates action or be retrieved by calling the GetCertificate action. Success means AWS accepted the request. */
    deleteCertificate: bindOperation(deleteCertificateOperation),
    /** Returns detailed metadata about the specified ACME account, including its status, public key thumbprint, and associated external account binding. */
    describeAcmeAccount: bindOperation(describeAcmeAccountOperation),
    /** Returns detailed metadata about the specified domain validation, including its status, domain scope, and DNS resource records required for validation. */
    describeAcmeDomainValidation: bindOperation(
      describeAcmeDomainValidationOperation,
    ),
    /** Returns detailed metadata about the specified ACME endpoint, including its status, URL, authorization behavior, and certificate authority configuration. */
    describeAcmeEndpoint: bindOperation(describeAcmeEndpointOperation),
    /** Returns detailed metadata about the specified external account binding, including the associated IAM role, expiration time, and usage history. */
    describeAcmeExternalAccountBinding: bindOperation(
      describeAcmeExternalAccountBindingOperation,
    ),
    /** Returns detailed metadata about the specified ACM certificate. */
    describeCertificate: bindOperation(describeCertificateOperation),
    /** Exports a private certificate issued by a private certificate authority (CA) or a public certificate for use anywhere. The exported file contains the certificate, the certificate chain, and the encrypted private key associated with the public key that is embedded in the certificate. For security, you must assign a passphrase for the private key when exporting it. */
    exportCertificate: bindOperation(exportCertificateOperation),
    /** Returns the account configuration options associated with an Amazon Web Services account. */
    getAccountConfiguration: bindOperation(getAccountConfigurationOperation),
    /** Retrieves the key ID and MAC key credentials for an external account binding. These credentials are used by ACME clients during account registration to bind to the endpoint. */
    getAcmeExternalAccountBindingCredentials: bindOperation(
      getAcmeExternalAccountBindingCredentialsOperation,
    ),
    /** Retrieves a certificate and its certificate chain. The certificate may be either a public or private certificate issued using the ACM RequestCertificate action, or a certificate imported into ACM using the ImportCertificate action. The chain consists of the certificate of the issuing CA and the intermediate certificates of any other subordinate CAs. All of the certificates are base64 encoded. You can use OpenSSL to decode the certificates and inspect individual fields. */
    getCertificate: bindOperation(getCertificateOperation),
    /** Imports a certificate into Certificate Manager (ACM) to use with services that are integrated with ACM. Note that integrated services allow only certificate types and keys they support to be associated with their resources. Further, their support differs depending on whether the certificate is imported into IAM or into ACM. For more information, see the documentation for each service. For more information about importing certificates into ACM, see Importing Certificates in the Certificate Manager User Guide. */
    importCertificate: bindOperation(importCertificateOperation),
    /** Retrieves a list of ACME accounts registered with the specified ACME endpoint. ACME accounts are created when clients use external account binding credentials to register. This call returns one page. Use listAcmeAccountsPages to read subsequent pages. */
    listAcmeAccounts: bindOperation(listAcmeAccountsOperation),
    /** Retrieves a list of domain validations for the specified ACME endpoint. This call returns one page. Use listAcmeDomainValidationsPages to read subsequent pages. */
    listAcmeDomainValidations: bindOperation(
      listAcmeDomainValidationsOperation,
    ),
    /** Retrieves a list of ACME endpoints in your account. Use this operation to view all configured ACME endpoints and their current status. This call returns one page. Use listAcmeEndpointsPages to read subsequent pages. */
    listAcmeEndpoints: bindOperation(listAcmeEndpointsOperation),
    /** Retrieves a list of external account bindings for the specified ACME endpoint. This call returns one page. Use listAcmeExternalAccountBindingsPages to read subsequent pages. */
    listAcmeExternalAccountBindings: bindOperation(
      listAcmeExternalAccountBindingsOperation,
    ),
    /** Returns per-domain validation summaries for an ACM certificate. Each summary includes the domain name, the active validation configuration, and the requested validation configuration when a validation method migration is in progress. You can use the results to monitor the progress of an email-to-DNS validation migration and to retrieve the CNAME records required for DNS validation. This call returns one page. Use listCertificateDomainValidationsPages to read subsequent pages. */
    listCertificateDomainValidations: bindOperation(
      listCertificateDomainValidationsOperation,
    ),
    /** Retrieves a list of certificate ARNs and domain names. You can request that only certificates that match a specific status be listed. You can also filter by specific attributes of the certificate. Default filtering returns only RSA_2048 certificates. For more information, see Filters. This call returns one page. Use listCertificatesPages to read subsequent pages. */
    listCertificates: bindOperation(listCertificatesOperation),
    /** Lists the tags that have been applied to the ACM certificate. Use the certificate's Amazon Resource Name (ARN) to specify the certificate. To add a tag to an ACM certificate, use the AddTagsToCertificate action. To delete a tag, use the RemoveTagsFromCertificate action. */
    listTagsForCertificate: bindOperation(listTagsForCertificateOperation),
    /** Lists the tags associated with an ACM resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Adds or modifies account-level configurations in ACM. Success means AWS accepted the request. */
    putAccountConfiguration: bindOperation(putAccountConfigurationOperation),
    /** Remove one or more tags from an ACM certificate. A tag consists of a key-value pair. If you do not specify the value portion of the tag when calling this function, the tag will be removed regardless of value. If you specify a value, the tag is removed only if it is associated with the specified value. Success means AWS accepted the request. */
    removeTagsFromCertificate: bindOperation(
      removeTagsFromCertificateOperation,
    ),
    /** Renews an eligible ACM certificate. In order to renew your Amazon Web Services Private CA certificates with ACM, you must first grant the ACM service principal permission to do so. For more information, see Testing Managed Renewal in the ACM User Guide. Success means AWS accepted the request. */
    renewCertificate: bindOperation(renewCertificateOperation),
    /** Requests an ACM certificate for use with other Amazon Web Services services. To request an ACM certificate, you must specify a fully qualified domain name (FQDN) in the DomainName parameter. You can also specify additional FQDNs in the SubjectAlternativeNames parameter. */
    requestCertificate: bindOperation(requestCertificateOperation),
    /** Resends the email that requests domain ownership validation. The domain owner or an authorized representative must approve the ACM certificate before it can be issued. The certificate can be approved by clicking a link in the mail to navigate to the Amazon certificate approval website and then clicking I Approve. However, the validation email can be blocked by spam filters. Therefore, if you do not receive the original mail, you can request that the mail be resent within 72 hours of requesting the ACM certificate. If more than 72 hours have elapsed since your original request or since your last attempt to resend validation mail, you must request a new certificate. For more information about setting up your contact email addresses, see Configure Email for your Domain. Success means AWS accepted the request. */
    resendValidationEmail: bindOperation(resendValidationEmailOperation),
    /** Revokes an ACME account, preventing it from requesting or revoking certificates. This operation is irreversible. Success means AWS accepted the request. */
    revokeAcmeAccount: bindOperation(revokeAcmeAccountOperation),
    /** Revokes an external account binding, preventing new ACME accounts from being registered using this binding. Existing ACME accounts that were previously registered using the binding are not affected and must be revoked separately. Success means AWS accepted the request. */
    revokeAcmeExternalAccountBinding: bindOperation(
      revokeAcmeExternalAccountBindingOperation,
    ),
    /** Revokes a public ACM certificate. You can only revoke certificates that have been previously exported. */
    revokeCertificate: bindOperation(revokeCertificateOperation),
    /** Retrieves a list of certificates matching search criteria. You can filter certificates by X.509 attributes and ACM specific properties like certificate status, type and renewal eligibility. This operation provides more flexible filtering than ListCertificates by supporting complex filter statements. This call returns one page. Use searchCertificatesPages to read subsequent pages. */
    searchCertificates: bindOperation(searchCertificatesOperation),
    /** Adds one or more tags to an ACM resource. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes one or more tags from an ACM resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates the prevalidation configuration of an existing domain validation. Success means AWS accepted the request. */
    updateAcmeDomainValidation: bindOperation(
      updateAcmeDomainValidationOperation,
    ),
    /** Updates the configuration of an existing ACME endpoint. You can change the authorization behavior, contact requirement, or certificate authority settings. Success means AWS accepted the request. */
    updateAcmeEndpoint: bindOperation(updateAcmeEndpointOperation),
    /** Updates certificate options. You can use this operation to change the domain validation method or specify whether to export your certificate. For more information, see Migrate from email to DNS validation and Certificate Manager Exportable Managed Certificates. Success means AWS accepted the request. */
    updateCertificateOptions: bindOperation(updateCertificateOptionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAcmeAccountsPages: bindOperationPages(listAcmeAccountsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAcmeDomainValidationsPages: bindOperationPages(
      listAcmeDomainValidationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAcmeEndpointsPages: bindOperationPages(listAcmeEndpointsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAcmeExternalAccountBindingsPages: bindOperationPages(
      listAcmeExternalAccountBindingsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCertificateDomainValidationsPages: bindOperationPages(
      listCertificateDomainValidationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCertificatesPages: bindOperationPages(listCertificatesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchCertificatesPages: bindOperationPages(searchCertificatesOperation),
  };
});
