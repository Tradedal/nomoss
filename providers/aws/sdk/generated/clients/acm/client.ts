import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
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
  DeleteMemberCertificateAuthorityInput,
  DeleteMemberCertificateInput,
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
  GetInventoryConfigurationInput,
  GetInventoryConfigurationOutput,
  GetInventoryInsightsInput,
  GetInventoryInsightsOutput,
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
  ListInventoryFindingsInput,
  ListInventoryFindingsOutput,
  ListInventoryRelatedResourcesInput,
  ListInventoryRelatedResourcesOutput,
  ListInventoryUsagesInput,
  ListInventoryUsagesOutput,
  ListTagsForCertificateRequest,
  ListTagsForCertificateResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  PutAccountConfigurationRequest,
  PutInventoryConfigurationInput,
  PutInventoryConfigurationOutput,
  RemoveTagsFromCertificateRequest,
  RenewCertificateRequest,
  RenewMemberCertificateInput,
  RequestCertificateRequest,
  RequestCertificateResponse,
  RequestInProgressException,
  ResendValidationEmailRequest,
  ResourceInUseException,
  ResourceNotFoundException,
  RestoreMemberCertificateAuthorityInput,
  RevokeAcmeAccountRequest,
  RevokeAcmeExternalAccountBindingRequest,
  RevokeCertificateRequest,
  RevokeCertificateResponse,
  RevokeMemberCertificateInput,
  RevokeMemberCertificateOutput,
  RevokeMemberIssuedCertificateInput,
  SearchCertificatesRequest,
  SearchCertificatesResponse,
  SearchInventoryInput,
  SearchInventoryOutput,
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
  UpdateMemberCertificateAuthorityInput,
  UpdateMemberCertificateOptionsInput,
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
          {
            locations: ["aws-cn"],
            url: "https://acm-acme.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://acm-acme.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://acm-acme.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://acm-acme.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://acm-acme.{region}.api.amazonwebservices.eu",
          },
        ],
        fips: [],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://acm-acme.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://acm-acme.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://acm-acme.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://acm-acme.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://acm-acme.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://acm-acme.{region}.api.amazonwebservices.eu",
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
    {
      operations: [
        "DeleteMemberCertificate",
        "DeleteMemberCertificateAuthority",
        "GetInventoryConfiguration",
        "GetInventoryInsights",
        "ListInventoryFindings",
        "ListInventoryRelatedResources",
        "ListInventoryUsages",
        "PutInventoryConfiguration",
        "RenewMemberCertificate",
        "RestoreMemberCertificateAuthority",
        "RevokeMemberCertificate",
        "RevokeMemberIssuedCertificate",
        "SearchInventory",
        "UpdateMemberCertificateAuthority",
        "UpdateMemberCertificateOptions",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://acm-inventory.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://acm-inventory.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://acm-inventory.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://acm-inventory.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://acm-inventory.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://acm-inventory.{region}.api.amazonwebservices.eu",
          },
        ],
        fips: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://acm-inventory-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://acm-inventory-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://acm-inventory-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://acm-inventory-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://acm-inventory-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://acm-inventory-fips.{region}.api.amazonwebservices.eu",
          },
        ],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://acm-inventory.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://acm-inventory.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://acm-inventory.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://acm-inventory.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://acm-inventory.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://acm-inventory.{region}.api.amazonwebservices.eu",
          },
        ],
        fipsDualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://acm-inventory-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://acm-inventory-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://acm-inventory-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://acm-inventory-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://acm-inventory-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://acm-inventory-fips.{region}.api.amazonwebservices.eu",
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
  ],
};

const acmErrorInvalidArnException = {
  name: "InvalidArnException",
  retryable: null,
  schema: InvalidArnException,
};

const acmErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const acmErrorInvalidTagException = {
  name: "InvalidTagException",
  retryable: null,
  schema: InvalidTagException,
};

const acmErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const acmErrorTagPolicyException = {
  name: "TagPolicyException",
  retryable: null,
  schema: TagPolicyException,
};

const acmErrorThrottlingException = {
  name: "ThrottlingException",
  code: "Throttling",
  retryable: null,
  schema: ThrottlingException,
};

const acmErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const acmErrorValidationException = {
  name: "ValidationException",
  code: "ValidationError",
  retryable: null,
  schema: ValidationException,
};

const acmErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const acmErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const acmErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDenied",
  retryable: null,
  schema: AccessDeniedException,
};

const acmErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const acmErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const acmErrorRequestInProgressException = {
  name: "RequestInProgressException",
  retryable: null,
  schema: RequestInProgressException,
};

const acmErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const acmErrorInvalidArgsException = {
  name: "InvalidArgsException",
  retryable: null,
  schema: InvalidArgsException,
};

const acmErrorInvalidDomainValidationOptionsException = {
  name: "InvalidDomainValidationOptionsException",
  retryable: null,
  schema: InvalidDomainValidationOptionsException,
};

const acmErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: InvalidStateException,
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
      payload: AddTagsToCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddTagsToCertificateRequest,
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
      payload: CreateAcmeDomainValidationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAcmeDomainValidationRequest,
    output: CreateAcmeDomainValidationResponse,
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
      payload: CreateAcmeEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAcmeEndpointRequest,
    output: CreateAcmeEndpointResponse,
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
      payload: CreateAcmeExternalAccountBindingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAcmeExternalAccountBindingRequest,
    output: CreateAcmeExternalAccountBindingResponse,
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
      payload: DeleteAcmeDomainValidationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAcmeDomainValidationRequest,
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
      payload: DeleteAcmeEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAcmeEndpointRequest,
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
      payload: DeleteAcmeExternalAccountBindingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAcmeExternalAccountBindingRequest,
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
      payload: DeleteCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCertificateRequest,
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

const deleteMemberCertificateOperation = () =>
  ({
    name: "DeleteMemberCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.DeleteMemberCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteMemberCertificateInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMemberCertificateInput,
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

const deleteMemberCertificateAuthorityOperation = () =>
  ({
    name: "DeleteMemberCertificateAuthority",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.DeleteMemberCertificateAuthority",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteMemberCertificateAuthorityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMemberCertificateAuthorityInput,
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
      payload: DescribeAcmeAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAcmeAccountRequest,
    output: DescribeAcmeAccountResponse,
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
      payload: DescribeAcmeDomainValidationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAcmeDomainValidationRequest,
    output: DescribeAcmeDomainValidationResponse,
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
      payload: DescribeAcmeEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAcmeEndpointRequest,
    output: DescribeAcmeEndpointResponse,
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
      payload: DescribeAcmeExternalAccountBindingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAcmeExternalAccountBindingRequest,
    output: DescribeAcmeExternalAccountBindingResponse,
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
      payload: DescribeCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCertificateRequest,
    output: DescribeCertificateResponse,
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
      payload: ExportCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ExportCertificateRequest,
    output: ExportCertificateResponse,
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
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: GetAccountConfigurationResponse,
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
      payload: GetAcmeExternalAccountBindingCredentialsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAcmeExternalAccountBindingCredentialsRequest,
    output: GetAcmeExternalAccountBindingCredentialsResponse,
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
      payload: GetCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCertificateRequest,
    output: GetCertificateResponse,
    errors: [
      acmErrorInvalidArnException,
      acmErrorRequestInProgressException,
      acmErrorResourceNotFoundException,
      acmErrorValidationException,
    ],
  }) as const;

const getInventoryConfigurationOperation = () =>
  ({
    name: "GetInventoryConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.GetInventoryConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetInventoryConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInventoryConfigurationInput,
    output: GetInventoryConfigurationOutput,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const getInventoryInsightsOperation = () =>
  ({
    name: "GetInventoryInsights",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.GetInventoryInsights",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetInventoryInsightsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInventoryInsightsInput,
    output: GetInventoryInsightsOutput,
    errors: [
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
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
      payload: ImportCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportCertificateRequest,
    output: ImportCertificateResponse,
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
      payload: ListAcmeAccountsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAcmeAccountsRequest,
    output: ListAcmeAccountsResponse,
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
      payload: ListAcmeDomainValidationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAcmeDomainValidationsRequest,
    output: ListAcmeDomainValidationsResponse,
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
      payload: ListAcmeEndpointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAcmeEndpointsRequest,
    output: ListAcmeEndpointsResponse,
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
      payload: ListAcmeExternalAccountBindingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAcmeExternalAccountBindingsRequest,
    output: ListAcmeExternalAccountBindingsResponse,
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
      payload: ListCertificateDomainValidationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCertificateDomainValidationsRequest,
    output: ListCertificateDomainValidationsResponse,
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
      payload: ListCertificatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCertificatesRequest,
    output: ListCertificatesResponse,
    errors: [acmErrorInvalidArgsException, acmErrorValidationException],
  }) as const;

const listInventoryFindingsOperation = () =>
  ({
    name: "ListInventoryFindings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ListInventoryFindings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInventoryFindingsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInventoryFindingsInput,
    output: ListInventoryFindingsOutput,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const listInventoryRelatedResourcesOperation = () =>
  ({
    name: "ListInventoryRelatedResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ListInventoryRelatedResources",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInventoryRelatedResourcesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInventoryRelatedResourcesInput,
    output: ListInventoryRelatedResourcesOutput,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const listInventoryUsagesOperation = () =>
  ({
    name: "ListInventoryUsages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.ListInventoryUsages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInventoryUsagesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInventoryUsagesInput,
    output: ListInventoryUsagesOutput,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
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
      payload: ListTagsForCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForCertificateRequest,
    output: ListTagsForCertificateResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: PutAccountConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutAccountConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorConflictException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
    ],
  }) as const;

const putInventoryConfigurationOperation = () =>
  ({
    name: "PutInventoryConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.PutInventoryConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutInventoryConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutInventoryConfigurationInput,
    output: PutInventoryConfigurationOutput,
    errors: [
      acmErrorConflictException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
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
      payload: RemoveTagsFromCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveTagsFromCertificateRequest,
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
      payload: RenewCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RenewCertificateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorInvalidArnException,
      acmErrorRequestInProgressException,
      acmErrorResourceNotFoundException,
      acmErrorValidationException,
    ],
  }) as const;

const renewMemberCertificateOperation = () =>
  ({
    name: "RenewMemberCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.RenewMemberCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RenewMemberCertificateInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RenewMemberCertificateInput,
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
      payload: RequestCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RequestCertificateRequest,
    output: RequestCertificateResponse,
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
      payload: ResendValidationEmailRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResendValidationEmailRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      acmErrorInvalidArnException,
      acmErrorInvalidDomainValidationOptionsException,
      acmErrorInvalidStateException,
      acmErrorResourceNotFoundException,
      acmErrorValidationException,
    ],
  }) as const;

const restoreMemberCertificateAuthorityOperation = () =>
  ({
    name: "RestoreMemberCertificateAuthority",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.RestoreMemberCertificateAuthority",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RestoreMemberCertificateAuthorityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RestoreMemberCertificateAuthorityInput,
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
      payload: RevokeAcmeAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RevokeAcmeAccountRequest,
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
      payload: RevokeAcmeExternalAccountBindingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RevokeAcmeExternalAccountBindingRequest,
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
      payload: RevokeCertificateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RevokeCertificateRequest,
    output: RevokeCertificateResponse,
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

const revokeMemberCertificateOperation = () =>
  ({
    name: "RevokeMemberCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.RevokeMemberCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RevokeMemberCertificateInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RevokeMemberCertificateInput,
    output: RevokeMemberCertificateOutput,
    errors: [
      acmErrorConflictException,
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
    ],
  }) as const;

const revokeMemberIssuedCertificateOperation = () =>
  ({
    name: "RevokeMemberIssuedCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.RevokeMemberIssuedCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RevokeMemberIssuedCertificateInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RevokeMemberIssuedCertificateInput,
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
      payload: SearchCertificatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SearchCertificatesRequest,
    output: SearchCertificatesResponse,
    errors: [
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
    ],
  }) as const;

const searchInventoryOperation = () =>
  ({
    name: "SearchInventory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.SearchInventory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: SearchInventoryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SearchInventoryInput,
    output: SearchInventoryOutput,
    errors: [
      acmErrorResourceNotFoundException,
      acmErrorThrottlingException,
      acmErrorValidationException,
      acmErrorAccessDeniedException,
      acmErrorInternalServerException,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateAcmeDomainValidationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAcmeDomainValidationRequest,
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
      payload: UpdateAcmeEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAcmeEndpointRequest,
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
      payload: UpdateCertificateOptionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCertificateOptionsRequest,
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

const updateMemberCertificateAuthorityOperation = () =>
  ({
    name: "UpdateMemberCertificateAuthority",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.UpdateMemberCertificateAuthority",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateMemberCertificateAuthorityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMemberCertificateAuthorityInput,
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

const updateMemberCertificateOptionsOperation = () =>
  ({
    name: "UpdateMemberCertificateOptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CertificateManager.UpdateMemberCertificateOptions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateMemberCertificateOptionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMemberCertificateOptionsInput,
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

/** Adds one or more tags to an ACM certificate. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. You specify the certificate on input by its Amazon Resource Name (ARN). You specify the tag by using a key-value pair. Success means AWS accepted the request. */
export const makeAddTagsToCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(addTagsToCertificateOperation()),
  );

/** Creates a domain validation for an ACME endpoint. Domain validations authorize the endpoint to issue certificates for specified domain names. You configure prevalidation to prove domain ownership. */
export const makeCreateAcmeDomainValidation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(createAcmeDomainValidationOperation()),
  );

/** Creates an ACME endpoint, which is a managed ACME server with a unique endpoint URL. After creation, ACME clients can use the endpoint URL to automate certificate issuance using the ACME protocol. */
export const makeCreateAcmeEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(createAcmeEndpointOperation()),
  );

/** Creates an external account binding (EAB) for an ACME endpoint. An EAB provides credentials that authorize an ACME client to register an account with the endpoint. Each EAB is associated with an IAM role that controls what certificate operations the ACME client can perform. */
export const makeCreateAcmeExternalAccountBinding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(createAcmeExternalAccountBindingOperation()),
  );

/** Deletes a domain validation. After deletion, the ACME endpoint can no longer issue certificates for the associated domain. Success means AWS accepted the request. */
export const makeDeleteAcmeDomainValidation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(deleteAcmeDomainValidationOperation()),
  );

/** Deletes an ACME endpoint. After deletion, the endpoint URL is no longer accessible and ACME clients cannot issue certificates through it. Any existing external account bindings and domain validations associated with the endpoint are also deleted. Success means AWS accepted the request. */
export const makeDeleteAcmeEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(deleteAcmeEndpointOperation()),
  );

/** Deletes an external account binding. Previously fetched credentials for this binding will no longer be usable for account registration. A deleted binding cannot be recovered. Success means AWS accepted the request. */
export const makeDeleteAcmeExternalAccountBinding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(deleteAcmeExternalAccountBindingOperation()),
  );

/** Deletes a certificate and its associated private key. If this action succeeds, the certificate is not available for use by Amazon Web Services services integrated with ACM. Deleting a certificate is eventually consistent. The may be a short delay before the certificate no longer appears in the list that can be displayed by calling the ListCertificates action or be retrieved by calling the GetCertificate action. Success means AWS accepted the request. */
export const makeDeleteCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(deleteCertificateOperation()),
  );

/** Deletes an AWS Certificate Manager (ACM) certificate in a member account of the caller's organization. ACM applies the rules of its DeleteCertificate operation, including when it cannot delete a certificate. For details, see DeleteCertificate in the AWS Certificate Manager API Reference. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see RenewMemberCertificate. Success means AWS accepted the request. */
export const makeDeleteMemberCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(deleteMemberCertificateOperation()),
  );

/** Deletes a private certificate authority (CA) in a member account of the caller's organization. AWS Private Certificate Authority (AWS Private CA) applies the rules of its DeleteCertificateAuthority operation, including which CA states can be deleted and how long a deleted CA can be restored. For details, see DeleteCertificateAuthority in the AWS Private CA API Reference. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see UpdateMemberCertificateAuthority. Success means AWS accepted the request. */
export const makeDeleteMemberCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(deleteMemberCertificateAuthorityOperation()),
  );

/** Returns detailed metadata about the specified ACME account, including its status, public key thumbprint, and associated external account binding. */
export const makeDescribeAcmeAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(describeAcmeAccountOperation()),
  );

/** Returns detailed metadata about the specified domain validation, including its status, domain scope, and DNS resource records required for validation. */
export const makeDescribeAcmeDomainValidation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(describeAcmeDomainValidationOperation()),
  );

/** Returns detailed metadata about the specified ACME endpoint, including its status, URL, authorization behavior, and certificate authority configuration. */
export const makeDescribeAcmeEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(describeAcmeEndpointOperation()),
  );

/** Returns detailed metadata about the specified external account binding, including the associated IAM role, expiration time, and usage history. */
export const makeDescribeAcmeExternalAccountBinding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(
      describeAcmeExternalAccountBindingOperation(),
    ),
  );

/** Returns detailed metadata about the specified ACM certificate. */
export const makeDescribeCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(describeCertificateOperation()),
  );

/** Exports a private certificate issued by a private certificate authority (CA) or a public certificate for use anywhere. The exported file contains the certificate, the certificate chain, and the encrypted private key associated with the public key that is embedded in the certificate. For security, you must assign a passphrase for the private key when exporting it. */
export const makeExportCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(exportCertificateOperation()),
  );

/** Returns the account configuration options associated with an Amazon Web Services account. */
export const makeGetAccountConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(getAccountConfigurationOperation()),
  );

/** Retrieves the key ID and MAC key credentials for an external account binding. These credentials are used by ACME clients during account registration to bind to the endpoint. */
export const makeGetAcmeExternalAccountBindingCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(
      getAcmeExternalAccountBindingCredentialsOperation(),
    ),
  );

/** Retrieves a certificate and its certificate chain. The certificate may be either a public or private certificate issued using the ACM RequestCertificate action, or a certificate imported into ACM using the ImportCertificate action. The chain consists of the certificate of the issuing CA and the intermediate certificates of any other subordinate CAs. All of the certificates are base64 encoded. You can use OpenSSL to decode the certificates and inspect individual fields. */
export const makeGetCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(getCertificateOperation()),
  );

/** Returns the organization's configuration for Certificate inventory for organizations. The certificate inventory is the set of certificates observed in the organization's accounts. The configuration says which Regions and accounts are collected, how long data is kept, and whether collection is on. It also shows how far setup has progressed, the organization's AWS Certificate Manager (ACM) plan (Essentials or Pro), and whether Certificate actions for organizations are on. Certificate actions are the operations that act on certificates and certificate authorities in the organization's member accounts. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. Before the first PutInventoryConfiguration call, the operation returns ResourceNotFoundException. */
export const makeGetInventoryConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(getInventoryConfigurationOperation()),
  );

/** Returns certificate counts from Certificate inventory for organizations, broken down by the requested aggregates. The certificate inventory is the set of certificates observed in the organization's accounts. An aggregate groups the count by one property, such as Region or key algorithm. Every aggregate except EXPIRY_WINDOW is ranked: it lists groups largest first and omits empty groups. The counts are precomputed, so the response and each aggregate result carry their own UpdatedAt, which can be earlier than the request. For a count under any other filter, use SearchInventory, whose TotalCount is computed at query time. Each aggregate is computed on its own, so one aggregate can be FAILED while the others are COMPLETE. Before the first PutInventoryConfiguration call, and while ProvisioningStatus is ENABLING, the counts might not be computed yet. Until they are, CertificateCount is 0 and UpdatedAt is absent. Ranked aggregates are COMPLETE with an empty Groups list. EXPIRY_WINDOW is FAILED until the first daily EXPIRY_WINDOW computation has run. While Status is DISABLED, retained data is served until retention removes it. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. GetInventoryInsights does not return ResourceNotFoundException. Before the first PutInventoryConfiguration call, only the management account can call it; a delegated administrator receives AccessDeniedException. A repeated aggregate returns ValidationException. An entry that selects no aggregate, or more than one, also returns ValidationException. */
export const makeGetInventoryInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(getInventoryInsightsOperation()),
  );

/** Imports a certificate into Certificate Manager (ACM) to use with services that are integrated with ACM. Note that integrated services allow only certificate types and keys they support to be associated with their resources. Further, their support differs depending on whether the certificate is imported into IAM or into ACM. For more information, see the documentation for each service. For more information about importing certificates into ACM, see Importing Certificates in the Certificate Manager User Guide. */
export const makeImportCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(importCertificateOperation()),
  );

/** Retrieves a list of ACME accounts registered with the specified ACME endpoint. ACME accounts are created when clients use external account binding credentials to register. This call returns one page. Use listAcmeAccountsPages to read subsequent pages. */
export const makeListAcmeAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(listAcmeAccountsOperation()),
  );

/** Retrieves a list of domain validations for the specified ACME endpoint. This call returns one page. Use listAcmeDomainValidationsPages to read subsequent pages. */
export const makeListAcmeDomainValidations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(listAcmeDomainValidationsOperation()),
  );

/** Retrieves a list of ACME endpoints in your account. Use this operation to view all configured ACME endpoints and their current status. This call returns one page. Use listAcmeEndpointsPages to read subsequent pages. */
export const makeListAcmeEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(listAcmeEndpointsOperation()),
  );

/** Retrieves a list of external account bindings for the specified ACME endpoint. This call returns one page. Use listAcmeExternalAccountBindingsPages to read subsequent pages. */
export const makeListAcmeExternalAccountBindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(listAcmeExternalAccountBindingsOperation()),
  );

/** Returns per-domain validation summaries for an ACM certificate. Each summary includes the domain name, the active validation configuration, and the requested validation configuration when a validation method migration is in progress. You can use the results to monitor the progress of an email-to-DNS validation migration and to retrieve the CNAME records required for DNS validation. This call returns one page. Use listCertificateDomainValidationsPages to read subsequent pages. */
export const makeListCertificateDomainValidations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(listCertificateDomainValidationsOperation()),
  );

/** Retrieves a list of certificate ARNs and domain names. You can request that only certificates that match a specific status be listed. You can also filter by specific attributes of the certificate. Default filtering returns only RSA_2048 certificates. For more information, see Filters. This call returns one page. Use listCertificatesPages to read subsequent pages. */
export const makeListCertificates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(listCertificatesOperation()),
  );

/** Lists the open findings for one certificate. Returns one page of findings and the total number of findings. A finding says that a certificate series has a problem you can fix, and how severe it is. A series is the set of certificates that one AWS Certificate Manager (ACM) certificate holds across renewals and reimports. A certificate's findings are the open findings of every series in which it is a current certificate. A rule that passes or does not apply produces no finding, so a certificate with no problems returns an empty list. Findings are sorted by severity, highest first, and then by RuleId in alphabetical order. Ties are broken in a fixed order that is unique to each finding, so paging returns every finding at least once. A finding can change while you page, for example when its severity rises. Then it is returned again, with its new values, at the top of a later page. Its FindingId does not change, so you can replace the copy you already have. To read the next page, repeat the request with the NextToken from the previous response. Keep the same CertificateIdentifier and Severity. A NextToken from a request with a different CertificateIdentifier or Severity returns ValidationException. Every response also reports the certificate's HighestFindingSeverity. It is NOT_EVALUATED until the certificate's findings have been evaluated. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. The operation returns ResourceNotFoundException in two cases, each with its own message: - The inventory is not configured: no PutInventoryConfiguration call has run. - The inventory has no certificate with the identifier. Do not match on the message to tell the cases apart. GetInventoryConfiguration says whether the inventory is configured. Before the first PutInventoryConfiguration call, only the management account can call it; a delegated administrator receives AccessDeniedException. This call returns one page. Use listInventoryFindingsPages to read subsequent pages. */
export const makeListInventoryFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(listInventoryFindingsOperation()),
  );

/** Lists the resources that one certificate maps to: AWS Certificate Manager certificates, AWS Private Certificate Authority (AWS Private CA) certificates, and AWS Private CA certificate authorities. Returns one page of related resources and the total number of related resources. Related resources are sorted by ResourceArn, in ascending order. To read the next page, repeat the request with the NextToken from the previous response and the same CertificateIdentifier. A NextToken from a request for a different certificate returns ValidationException. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. The operation returns ResourceNotFoundException before the first PutInventoryConfiguration call. Until then, only the management account can call it; a delegated administrator receives AccessDeniedException. It also returns ResourceNotFoundException when the inventory has no certificate with the identifier. This call returns one page. Use listInventoryRelatedResourcesPages to read subsequent pages. */
export const makeListInventoryRelatedResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(listInventoryRelatedResourcesOperation()),
  );

/** Lists the places where one certificate was observed in use, such as load balancers and Amazon CloudFront distributions. Returns one page of usages and the total number of usages. Usages are sorted by target, in ascending order. To read the next page, repeat the request with the NextToken from the previous response and the same CertificateIdentifier. A NextToken from a request for a different certificate returns ValidationException. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. The operation returns ResourceNotFoundException before the first PutInventoryConfiguration call. Until then, only the management account can call it; a delegated administrator receives AccessDeniedException. It also returns ResourceNotFoundException when the inventory has no certificate with the identifier. This call returns one page. Use listInventoryUsagesPages to read subsequent pages. */
export const makeListInventoryUsages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(listInventoryUsagesOperation()),
  );

/** Lists the tags that have been applied to the ACM certificate. Use the certificate's Amazon Resource Name (ARN) to specify the certificate. To add a tag to an ACM certificate, use the AddTagsToCertificate action. To delete a tag, use the RemoveTagsFromCertificate action. */
export const makeListTagsForCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(listTagsForCertificateOperation()),
  );

/** Lists the tags associated with an ACM resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(listTagsForResourceOperation()),
  );

/** Adds or modifies account-level configurations in ACM. Success means AWS accepted the request. */
export const makePutAccountConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(putAccountConfigurationOperation()),
  );

/** Sets the organization's configuration for Certificate inventory for organizations, and returns it. The certificate inventory is the set of certificates observed in the organization's accounts. The first call with Status ENABLED creates the configuration. The Region of that call becomes the home Region, and later calls must be made there. Setup in the organization's accounts continues after the call returns. To follow it, read ProvisioningStatus with GetInventoryConfiguration. The caller must be the organization's management account or its delegated administrator in AWS Organizations. Otherwise, the operation returns AccessDeniedException. The first call starts the organization's AWS Certificate Manager (ACM) plan (Essentials or Pro), so only the management account can make it. A delegated administrator can make later calls as soon as it is registered. The call does not require that AWS Organizations trusted access is on, that all features are enabled in the organization, or that a delegated administrator is registered. Setup requires them. If a requirement is not met, GetInventoryConfiguration shows ProvisioningStatus FAILED, with a reason code and a message. The operation returns ConflictException for these calls: - A first call with Status DISABLED. - A call from a Region other than the home Region. - A call while a previous change is still being set up, unless it repeats the stored configuration. DataRetentionDays is not kept when you omit it. A call without it sets retention to 90 days, even if a different value is stored. LifecycleManagement turns Certificate actions for organizations on or off. Certificate actions are the operations that act on certificates and certificate authorities in the organization's member accounts. Omit LifecycleManagement to keep the stored value. The first call can turn certificate actions on, and no registered delegated administrator is needed. Status DISABLED also turns certificate actions off. Turning them on while Status is DISABLED returns ValidationException. To follow setup in the member accounts, read LifecycleManagement.ProvisioningStatus with GetInventoryConfiguration. ExpiryNotification sets certificate expiry notifications. Omit it to keep the stored setting, or set Enabled to false to turn notifications off. With Enabled true, Channel and TopicArn are required. The topic must be a standard (non-FIFO) Amazon SNS topic in the management account and the home Region. It must also be in the partition of the endpoint you call. Otherwise, the operation returns ValidationException. Each save with Enabled true verifies the topic again after the call returns. To follow it, read LastDeliveryStatus with GetInventoryConfiguration. A call that repeats the stored configuration returns it, even while a previous change is still being set up. To retry a failed setup, repeat the call with Status ENABLED after ProvisioningStatus is FAILED. With ExpiryNotification Enabled true, a repeated call also verifies the topic again. InventoryTier names the organization's ACM plan: Essentials or Pro. It is optional. Omit it to keep the current plan. While the organization has no plan, such as on the first call, a call with Status ENABLED must name one. Otherwise, it returns ValidationException. With Status ENABLED, the named plan is the plan to subscribe to. The first plan and a higher plan take effect immediately. A lower plan takes effect at the end of the billing period. With Status DISABLED, InventoryTier is ignored. Certificate actions turn off immediately. The plan ends at the end of the billing period, and collection stays on until then. Repeating the DISABLED call before then does not change the plan again. If the organization has no plan, a DISABLED call turns collection off immediately. Until the plan ends, a Status ENABLED call that omits InventoryTier leaves the end in place. To read the scheduled end, use InventoryTierConfiguration.ScheduledChange in GetInventoryConfiguration. A call that names the ending plan returns ConflictException. A call that names the other plan replaces the scheduled end with that plan. A scheduled downgrade cannot be taken back either. While one is scheduled, a call that names the plan in effect returns ConflictException. Only the management account can start, change, or end the plan. A delegated administrator call that would do so returns AccessDeniedException. A delegated administrator call succeeds when it omits InventoryTier or names the plan last requested. While the plan is scheduled to end, there is no requested plan, so a delegated administrator call that names any plan returns AccessDeniedException. The response does not include the plan. Read InventoryTierConfiguration with GetInventoryConfiguration, which can take a few seconds to show a change. */
export const makePutInventoryConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(putInventoryConfigurationOperation()),
  );

/** Remove one or more tags from an ACM certificate. A tag consists of a key-value pair. If you do not specify the value portion of the tag when calling this function, the tag will be removed regardless of value. If you specify a value, the tag is removed only if it is associated with the specified value. Success means AWS accepted the request. */
export const makeRemoveTagsFromCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(removeTagsFromCertificateOperation()),
  );

/** Renews an eligible ACM certificate. In order to renew your Amazon Web Services Private CA certificates with ACM, you must first grant the ACM service principal permission to do so. For more information, see Testing Managed Renewal in the ACM User Guide. Success means AWS accepted the request. */
export const makeRenewCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(renewCertificateOperation()),
  );

/** Renews an AWS Certificate Manager (ACM) certificate in a member account of the caller's organization. ACM applies the rules of its RenewCertificate operation, including which certificates it can renew. For details, see RenewCertificate in the AWS Certificate Manager API Reference. The caller must be the organization's management account or its delegated administrator. The operation acts in the member account and Region that the certificate ARN names. It returns AccessDeniedException in these cases, and, except where noted, the message names the unmet condition: - The caller's account is not in an organization, or the organization is not active in AWS Certificate Manager. - The caller is neither the management account nor the delegated administrator. - The certificate is in the caller's own account. Call the ACM operation in that account instead. - The organization has no certificate inventory configuration. - Certificate actions for organizations are turned off. Certificate actions are the operations that act on certificates and certificate authorities in member accounts. Turn them on with LifecycleManagement in PutInventoryConfiguration. - The certificate's Region is outside the RegionalScope of the configuration. - The certificate's account is not an active member of the organization, or is outside the AccountScope of the configuration. - The Regions enabled for the certificate's account are not recorded yet. - AWS Certificate Manager is not authorized to act in the certificate's account, because the account is not in the organization or access setup there has not finished. If member operations are not available in the Region you call, the operation returns AccessDeniedException with the message Unauthorized, before any of the checks above. An ARN that is malformed, does not name an ACM certificate, is in another partition, or names an unknown Region also returns AccessDeniedException with the message Unauthorized. A call outside the organization's home Region returns ResourceNotFoundException, and the message names the home Region. A certificate ARN whose Region is not enabled for its account, or where ACM is not available, returns ValidationException. A certificate ARN that is too long for the operation to act on, even within the length limit of CertificateArn, also returns ValidationException. Errors that ACM returns in the member account are returned as these errors: - ResourceNotFoundException: ACM did not find the certificate. - ConflictException: ACM reports a conflict, such as a certificate state that does not allow the change. - ValidationException: ACM rejects the request, or reports that a quota is reached. - ThrottlingException: ACM throttles the call. Any other error returns InternalServerException. Success means AWS accepted the request. */
export const makeRenewMemberCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(renewMemberCertificateOperation()),
  );

/** Requests an ACM certificate for use with other Amazon Web Services services. To request an ACM certificate, you must specify a fully qualified domain name (FQDN) in the DomainName parameter. You can also specify additional FQDNs in the SubjectAlternativeNames parameter. */
export const makeRequestCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(requestCertificateOperation()),
  );

/** Resends the email that requests domain ownership validation. The domain owner or an authorized representative must approve the ACM certificate before it can be issued. The certificate can be approved by clicking a link in the mail to navigate to the Amazon certificate approval website and then clicking I Approve. However, the validation email can be blocked by spam filters. Therefore, if you do not receive the original mail, you can request that the mail be resent within 72 hours of requesting the ACM certificate. If more than 72 hours have elapsed since your original request or since your last attempt to resend validation mail, you must request a new certificate. For more information about setting up your contact email addresses, see Configure Email for your Domain. Success means AWS accepted the request. */
export const makeResendValidationEmail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(resendValidationEmailOperation()),
  );

/** Restores a deleted private certificate authority (CA) in a member account of the caller's organization. AWS Private Certificate Authority (AWS Private CA) applies the rules of its RestoreCertificateAuthority operation, including which CAs can be restored and until when. For details, see RestoreCertificateAuthority in the AWS Private CA API Reference. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see UpdateMemberCertificateAuthority. Success means AWS accepted the request. */
export const makeRestoreMemberCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(restoreMemberCertificateAuthorityOperation()),
  );

/** Revokes an ACME account, preventing it from requesting or revoking certificates. This operation is irreversible. Success means AWS accepted the request. */
export const makeRevokeAcmeAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(revokeAcmeAccountOperation()),
  );

/** Revokes an external account binding, preventing new ACME accounts from being registered using this binding. Existing ACME accounts that were previously registered using the binding are not affected and must be revoked separately. Success means AWS accepted the request. */
export const makeRevokeAcmeExternalAccountBinding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(revokeAcmeExternalAccountBindingOperation()),
  );

/** Revokes a public ACM certificate. You can only revoke certificates that have been previously exported. */
export const makeRevokeCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(revokeCertificateOperation()),
  );

/** Revokes an AWS Certificate Manager (ACM) certificate in a member account of the caller's organization, and returns the ARN of the revoked certificate. ACM applies the rules of its RevokeCertificate operation, including which certificates it can revoke. For details, see RevokeCertificate in the AWS Certificate Manager API Reference. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see RenewMemberCertificate. */
export const makeRevokeMemberCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(revokeMemberCertificateOperation()),
  );

/** Revokes a certificate that a private certificate authority (CA) in a member account of the caller's organization issued. AWS Private Certificate Authority (AWS Private CA) applies the rules of its RevokeCertificate operation, including which certificates it can revoke. For details, see RevokeCertificate in the AWS Private CA API Reference. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see UpdateMemberCertificateAuthority. Success means AWS accepted the request. */
export const makeRevokeMemberIssuedCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(revokeMemberIssuedCertificateOperation()),
  );

/** Retrieves a list of certificates matching search criteria. You can filter certificates by X.509 attributes and ACM specific properties like certificate status, type and renewal eligibility. This operation provides more flexible filtering than ListCertificates by supporting complex filter statements. This call returns one page. Use searchCertificatesPages to read subsequent pages. */
export const makeSearchCertificates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(searchCertificatesOperation()),
  );

/** Searches Certificate inventory for organizations and returns one page of certificates, with the number that match. The certificate inventory is the set of certificates observed in the organization's accounts. Filter combines typed predicates with And, Or, and Not. Omit it to search every certificate. These limits apply: - An And or Or list holds 1 to 15 statements. - Statements nest at most 3 levels deep. Filter itself is level 1, and each statement inside an And, Or, or Not is one level deeper. For example, an And of Not statements that each hold a predicate is 3 levels deep. - A filter holds at most 20 predicates in total. Results are sorted by NotAfter, latest first, unless SortBy and SortOrder say otherwise. To read the next page, repeat the request with the NextToken from the previous response. Keep the same Filter, SortBy, and SortOrder. A NextToken from a search with a different Filter, SortBy, or SortOrder returns ValidationException. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. Before the first PutInventoryConfiguration call, the operation returns ResourceNotFoundException. Until then, only the management account can call it; a delegated administrator receives AccessDeniedException. This call returns one page. Use searchInventoryPages to read subsequent pages. */
export const makeSearchInventory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(searchInventoryOperation()),
  );

/** Adds one or more tags to an ACM resource. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(tagResourceOperation()),
  );

/** Removes one or more tags from an ACM resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(untagResourceOperation()),
  );

/** Updates the prevalidation configuration of an existing domain validation. Success means AWS accepted the request. */
export const makeUpdateAcmeDomainValidation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(updateAcmeDomainValidationOperation()),
  );

/** Updates the configuration of an existing ACME endpoint. You can change the authorization behavior, contact requirement, or certificate authority settings. Success means AWS accepted the request. */
export const makeUpdateAcmeEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(updateAcmeEndpointOperation()),
  );

/** Updates certificate options. You can use this operation to change the domain validation method or specify whether to export your certificate. For more information, see Migrate from email to DNS validation and Certificate Manager Exportable Managed Certificates. Success means AWS accepted the request. */
export const makeUpdateCertificateOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(updateCertificateOptionsOperation()),
  );

/** Updates the status or the revocation configuration of a private certificate authority (CA) in a member account of the caller's organization. AWS Private Certificate Authority (AWS Private CA) applies the rules of its UpdateCertificateAuthority operation, including which status changes and revocation settings it accepts. For details, see UpdateCertificateAuthority in the AWS Private CA API Reference. A parameter you omit is not sent to AWS Private CA, so that setting is unchanged. AWS Private CA writes CRLs to the Amazon S3 bucket named by S3BucketName in its own CrlConfiguration, which you set with AWS Private CA in the member account. The caller must be the organization's management account or its delegated administrator. The operation acts in the member account and Region that the certificate authority ARN names. It returns AccessDeniedException in these cases, and, except where noted, the message names the unmet condition: - The caller's account is not in an organization, or the organization is not active in AWS Certificate Manager. - The caller is neither the management account nor the delegated administrator. - The certificate authority is in the caller's own account. Call the AWS Private CA operation in that account instead. - The organization has no certificate inventory configuration. - Certificate actions for organizations are turned off. Certificate actions are the operations that act on certificates and certificate authorities in member accounts. Turn them on with LifecycleManagement in PutInventoryConfiguration. - The certificate authority's Region is outside the RegionalScope of the configuration. - The certificate authority's account is not an active member of the organization, or is outside the AccountScope of the configuration. - The Regions enabled for the certificate authority's account are not recorded yet. - AWS Certificate Manager is not authorized to act in the certificate authority's account, because the account is not in the organization or access setup there has not finished. If member operations are not available in the Region you call, the operation returns AccessDeniedException with the message Unauthorized, before any of the checks above. An ARN that is malformed, does not name an AWS Private CA certificate authority, is in another partition, or names an unknown Region also returns AccessDeniedException with the message Unauthorized. A call outside the organization's home Region returns ResourceNotFoundException, and the message names the home Region. A certificate authority ARN whose Region is not enabled for its account, or where AWS Private CA is not available, returns ValidationException. A certificate authority ARN that is too long for the operation to act on, even within the length limit of CertificateAuthorityArn, also returns ValidationException. Errors that AWS Private CA returns in the member account are returned as these errors: - ResourceNotFoundException: AWS Private CA did not find the certificate authority. - ConflictException: AWS Private CA reports a conflict, such as a certificate authority state that does not allow the change. - ValidationException: AWS Private CA rejects the request, or reports that a quota is reached. - ThrottlingException: AWS Private CA throttles the call. Any other error returns InternalServerException. Success means AWS accepted the request. */
export const makeUpdateMemberCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(updateMemberCertificateAuthorityOperation()),
  );

/** Updates the options of an AWS Certificate Manager (ACM) certificate in a member account of the caller's organization. ACM applies the rules of its UpdateCertificateOptions operation, including which options can change after a certificate is created. For details, see UpdateCertificateOptions in the AWS Certificate Manager API Reference. An option you omit is not sent to ACM, so it is unchanged. A request that sets neither Export nor ValidationMethod returns ValidationException. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see RenewMemberCertificate. Success means AWS accepted the request. */
export const makeUpdateMemberCertificateOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(acmService)(updateMemberCertificateOptionsOperation()),
  );

/** The makeACMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeACMClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listInventoryFindingsOperationDefinition =
    listInventoryFindingsOperation();
  const listInventoryRelatedResourcesOperationDefinition =
    listInventoryRelatedResourcesOperation();
  const listInventoryUsagesOperationDefinition = listInventoryUsagesOperation();
  const searchCertificatesOperationDefinition = searchCertificatesOperation();
  const searchInventoryOperationDefinition = searchInventoryOperation();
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
    /** Deletes an AWS Certificate Manager (ACM) certificate in a member account of the caller's organization. ACM applies the rules of its DeleteCertificate operation, including when it cannot delete a certificate. For details, see DeleteCertificate in the AWS Certificate Manager API Reference. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see RenewMemberCertificate. Success means AWS accepted the request. */
    deleteMemberCertificate: bindOperation(deleteMemberCertificateOperation()),
    /** Deletes a private certificate authority (CA) in a member account of the caller's organization. AWS Private Certificate Authority (AWS Private CA) applies the rules of its DeleteCertificateAuthority operation, including which CA states can be deleted and how long a deleted CA can be restored. For details, see DeleteCertificateAuthority in the AWS Private CA API Reference. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see UpdateMemberCertificateAuthority. Success means AWS accepted the request. */
    deleteMemberCertificateAuthority: bindOperation(
      deleteMemberCertificateAuthorityOperation(),
    ),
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
    /** Returns the organization's configuration for Certificate inventory for organizations. The certificate inventory is the set of certificates observed in the organization's accounts. The configuration says which Regions and accounts are collected, how long data is kept, and whether collection is on. It also shows how far setup has progressed, the organization's AWS Certificate Manager (ACM) plan (Essentials or Pro), and whether Certificate actions for organizations are on. Certificate actions are the operations that act on certificates and certificate authorities in the organization's member accounts. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. Before the first PutInventoryConfiguration call, the operation returns ResourceNotFoundException. */
    getInventoryConfiguration: bindOperation(
      getInventoryConfigurationOperation(),
    ),
    /** Returns certificate counts from Certificate inventory for organizations, broken down by the requested aggregates. The certificate inventory is the set of certificates observed in the organization's accounts. An aggregate groups the count by one property, such as Region or key algorithm. Every aggregate except EXPIRY_WINDOW is ranked: it lists groups largest first and omits empty groups. The counts are precomputed, so the response and each aggregate result carry their own UpdatedAt, which can be earlier than the request. For a count under any other filter, use SearchInventory, whose TotalCount is computed at query time. Each aggregate is computed on its own, so one aggregate can be FAILED while the others are COMPLETE. Before the first PutInventoryConfiguration call, and while ProvisioningStatus is ENABLING, the counts might not be computed yet. Until they are, CertificateCount is 0 and UpdatedAt is absent. Ranked aggregates are COMPLETE with an empty Groups list. EXPIRY_WINDOW is FAILED until the first daily EXPIRY_WINDOW computation has run. While Status is DISABLED, retained data is served until retention removes it. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. GetInventoryInsights does not return ResourceNotFoundException. Before the first PutInventoryConfiguration call, only the management account can call it; a delegated administrator receives AccessDeniedException. A repeated aggregate returns ValidationException. An entry that selects no aggregate, or more than one, also returns ValidationException. */
    getInventoryInsights: bindOperation(getInventoryInsightsOperation()),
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
    /** Lists the open findings for one certificate. Returns one page of findings and the total number of findings. A finding says that a certificate series has a problem you can fix, and how severe it is. A series is the set of certificates that one AWS Certificate Manager (ACM) certificate holds across renewals and reimports. A certificate's findings are the open findings of every series in which it is a current certificate. A rule that passes or does not apply produces no finding, so a certificate with no problems returns an empty list. Findings are sorted by severity, highest first, and then by RuleId in alphabetical order. Ties are broken in a fixed order that is unique to each finding, so paging returns every finding at least once. A finding can change while you page, for example when its severity rises. Then it is returned again, with its new values, at the top of a later page. Its FindingId does not change, so you can replace the copy you already have. To read the next page, repeat the request with the NextToken from the previous response. Keep the same CertificateIdentifier and Severity. A NextToken from a request with a different CertificateIdentifier or Severity returns ValidationException. Every response also reports the certificate's HighestFindingSeverity. It is NOT_EVALUATED until the certificate's findings have been evaluated. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. The operation returns ResourceNotFoundException in two cases, each with its own message: - The inventory is not configured: no PutInventoryConfiguration call has run. - The inventory has no certificate with the identifier. Do not match on the message to tell the cases apart. GetInventoryConfiguration says whether the inventory is configured. Before the first PutInventoryConfiguration call, only the management account can call it; a delegated administrator receives AccessDeniedException. This call returns one page. Use listInventoryFindingsPages to read subsequent pages. */
    listInventoryFindings: bindOperation(
      listInventoryFindingsOperationDefinition,
    ),
    /** Lists the resources that one certificate maps to: AWS Certificate Manager certificates, AWS Private Certificate Authority (AWS Private CA) certificates, and AWS Private CA certificate authorities. Returns one page of related resources and the total number of related resources. Related resources are sorted by ResourceArn, in ascending order. To read the next page, repeat the request with the NextToken from the previous response and the same CertificateIdentifier. A NextToken from a request for a different certificate returns ValidationException. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. The operation returns ResourceNotFoundException before the first PutInventoryConfiguration call. Until then, only the management account can call it; a delegated administrator receives AccessDeniedException. It also returns ResourceNotFoundException when the inventory has no certificate with the identifier. This call returns one page. Use listInventoryRelatedResourcesPages to read subsequent pages. */
    listInventoryRelatedResources: bindOperation(
      listInventoryRelatedResourcesOperationDefinition,
    ),
    /** Lists the places where one certificate was observed in use, such as load balancers and Amazon CloudFront distributions. Returns one page of usages and the total number of usages. Usages are sorted by target, in ascending order. To read the next page, repeat the request with the NextToken from the previous response and the same CertificateIdentifier. A NextToken from a request for a different certificate returns ValidationException. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. The operation returns ResourceNotFoundException before the first PutInventoryConfiguration call. Until then, only the management account can call it; a delegated administrator receives AccessDeniedException. It also returns ResourceNotFoundException when the inventory has no certificate with the identifier. This call returns one page. Use listInventoryUsagesPages to read subsequent pages. */
    listInventoryUsages: bindOperation(listInventoryUsagesOperationDefinition),
    /** Lists the tags that have been applied to the ACM certificate. Use the certificate's Amazon Resource Name (ARN) to specify the certificate. To add a tag to an ACM certificate, use the AddTagsToCertificate action. To delete a tag, use the RemoveTagsFromCertificate action. */
    listTagsForCertificate: bindOperation(listTagsForCertificateOperation()),
    /** Lists the tags associated with an ACM resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Adds or modifies account-level configurations in ACM. Success means AWS accepted the request. */
    putAccountConfiguration: bindOperation(putAccountConfigurationOperation()),
    /** Sets the organization's configuration for Certificate inventory for organizations, and returns it. The certificate inventory is the set of certificates observed in the organization's accounts. The first call with Status ENABLED creates the configuration. The Region of that call becomes the home Region, and later calls must be made there. Setup in the organization's accounts continues after the call returns. To follow it, read ProvisioningStatus with GetInventoryConfiguration. The caller must be the organization's management account or its delegated administrator in AWS Organizations. Otherwise, the operation returns AccessDeniedException. The first call starts the organization's AWS Certificate Manager (ACM) plan (Essentials or Pro), so only the management account can make it. A delegated administrator can make later calls as soon as it is registered. The call does not require that AWS Organizations trusted access is on, that all features are enabled in the organization, or that a delegated administrator is registered. Setup requires them. If a requirement is not met, GetInventoryConfiguration shows ProvisioningStatus FAILED, with a reason code and a message. The operation returns ConflictException for these calls: - A first call with Status DISABLED. - A call from a Region other than the home Region. - A call while a previous change is still being set up, unless it repeats the stored configuration. DataRetentionDays is not kept when you omit it. A call without it sets retention to 90 days, even if a different value is stored. LifecycleManagement turns Certificate actions for organizations on or off. Certificate actions are the operations that act on certificates and certificate authorities in the organization's member accounts. Omit LifecycleManagement to keep the stored value. The first call can turn certificate actions on, and no registered delegated administrator is needed. Status DISABLED also turns certificate actions off. Turning them on while Status is DISABLED returns ValidationException. To follow setup in the member accounts, read LifecycleManagement.ProvisioningStatus with GetInventoryConfiguration. ExpiryNotification sets certificate expiry notifications. Omit it to keep the stored setting, or set Enabled to false to turn notifications off. With Enabled true, Channel and TopicArn are required. The topic must be a standard (non-FIFO) Amazon SNS topic in the management account and the home Region. It must also be in the partition of the endpoint you call. Otherwise, the operation returns ValidationException. Each save with Enabled true verifies the topic again after the call returns. To follow it, read LastDeliveryStatus with GetInventoryConfiguration. A call that repeats the stored configuration returns it, even while a previous change is still being set up. To retry a failed setup, repeat the call with Status ENABLED after ProvisioningStatus is FAILED. With ExpiryNotification Enabled true, a repeated call also verifies the topic again. InventoryTier names the organization's ACM plan: Essentials or Pro. It is optional. Omit it to keep the current plan. While the organization has no plan, such as on the first call, a call with Status ENABLED must name one. Otherwise, it returns ValidationException. With Status ENABLED, the named plan is the plan to subscribe to. The first plan and a higher plan take effect immediately. A lower plan takes effect at the end of the billing period. With Status DISABLED, InventoryTier is ignored. Certificate actions turn off immediately. The plan ends at the end of the billing period, and collection stays on until then. Repeating the DISABLED call before then does not change the plan again. If the organization has no plan, a DISABLED call turns collection off immediately. Until the plan ends, a Status ENABLED call that omits InventoryTier leaves the end in place. To read the scheduled end, use InventoryTierConfiguration.ScheduledChange in GetInventoryConfiguration. A call that names the ending plan returns ConflictException. A call that names the other plan replaces the scheduled end with that plan. A scheduled downgrade cannot be taken back either. While one is scheduled, a call that names the plan in effect returns ConflictException. Only the management account can start, change, or end the plan. A delegated administrator call that would do so returns AccessDeniedException. A delegated administrator call succeeds when it omits InventoryTier or names the plan last requested. While the plan is scheduled to end, there is no requested plan, so a delegated administrator call that names any plan returns AccessDeniedException. The response does not include the plan. Read InventoryTierConfiguration with GetInventoryConfiguration, which can take a few seconds to show a change. */
    putInventoryConfiguration: bindOperation(
      putInventoryConfigurationOperation(),
    ),
    /** Remove one or more tags from an ACM certificate. A tag consists of a key-value pair. If you do not specify the value portion of the tag when calling this function, the tag will be removed regardless of value. If you specify a value, the tag is removed only if it is associated with the specified value. Success means AWS accepted the request. */
    removeTagsFromCertificate: bindOperation(
      removeTagsFromCertificateOperation(),
    ),
    /** Renews an eligible ACM certificate. In order to renew your Amazon Web Services Private CA certificates with ACM, you must first grant the ACM service principal permission to do so. For more information, see Testing Managed Renewal in the ACM User Guide. Success means AWS accepted the request. */
    renewCertificate: bindOperation(renewCertificateOperation()),
    /** Renews an AWS Certificate Manager (ACM) certificate in a member account of the caller's organization. ACM applies the rules of its RenewCertificate operation, including which certificates it can renew. For details, see RenewCertificate in the AWS Certificate Manager API Reference. The caller must be the organization's management account or its delegated administrator. The operation acts in the member account and Region that the certificate ARN names. It returns AccessDeniedException in these cases, and, except where noted, the message names the unmet condition: - The caller's account is not in an organization, or the organization is not active in AWS Certificate Manager. - The caller is neither the management account nor the delegated administrator. - The certificate is in the caller's own account. Call the ACM operation in that account instead. - The organization has no certificate inventory configuration. - Certificate actions for organizations are turned off. Certificate actions are the operations that act on certificates and certificate authorities in member accounts. Turn them on with LifecycleManagement in PutInventoryConfiguration. - The certificate's Region is outside the RegionalScope of the configuration. - The certificate's account is not an active member of the organization, or is outside the AccountScope of the configuration. - The Regions enabled for the certificate's account are not recorded yet. - AWS Certificate Manager is not authorized to act in the certificate's account, because the account is not in the organization or access setup there has not finished. If member operations are not available in the Region you call, the operation returns AccessDeniedException with the message Unauthorized, before any of the checks above. An ARN that is malformed, does not name an ACM certificate, is in another partition, or names an unknown Region also returns AccessDeniedException with the message Unauthorized. A call outside the organization's home Region returns ResourceNotFoundException, and the message names the home Region. A certificate ARN whose Region is not enabled for its account, or where ACM is not available, returns ValidationException. A certificate ARN that is too long for the operation to act on, even within the length limit of CertificateArn, also returns ValidationException. Errors that ACM returns in the member account are returned as these errors: - ResourceNotFoundException: ACM did not find the certificate. - ConflictException: ACM reports a conflict, such as a certificate state that does not allow the change. - ValidationException: ACM rejects the request, or reports that a quota is reached. - ThrottlingException: ACM throttles the call. Any other error returns InternalServerException. Success means AWS accepted the request. */
    renewMemberCertificate: bindOperation(renewMemberCertificateOperation()),
    /** Requests an ACM certificate for use with other Amazon Web Services services. To request an ACM certificate, you must specify a fully qualified domain name (FQDN) in the DomainName parameter. You can also specify additional FQDNs in the SubjectAlternativeNames parameter. */
    requestCertificate: bindOperation(requestCertificateOperation()),
    /** Resends the email that requests domain ownership validation. The domain owner or an authorized representative must approve the ACM certificate before it can be issued. The certificate can be approved by clicking a link in the mail to navigate to the Amazon certificate approval website and then clicking I Approve. However, the validation email can be blocked by spam filters. Therefore, if you do not receive the original mail, you can request that the mail be resent within 72 hours of requesting the ACM certificate. If more than 72 hours have elapsed since your original request or since your last attempt to resend validation mail, you must request a new certificate. For more information about setting up your contact email addresses, see Configure Email for your Domain. Success means AWS accepted the request. */
    resendValidationEmail: bindOperation(resendValidationEmailOperation()),
    /** Restores a deleted private certificate authority (CA) in a member account of the caller's organization. AWS Private Certificate Authority (AWS Private CA) applies the rules of its RestoreCertificateAuthority operation, including which CAs can be restored and until when. For details, see RestoreCertificateAuthority in the AWS Private CA API Reference. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see UpdateMemberCertificateAuthority. Success means AWS accepted the request. */
    restoreMemberCertificateAuthority: bindOperation(
      restoreMemberCertificateAuthorityOperation(),
    ),
    /** Revokes an ACME account, preventing it from requesting or revoking certificates. This operation is irreversible. Success means AWS accepted the request. */
    revokeAcmeAccount: bindOperation(revokeAcmeAccountOperation()),
    /** Revokes an external account binding, preventing new ACME accounts from being registered using this binding. Existing ACME accounts that were previously registered using the binding are not affected and must be revoked separately. Success means AWS accepted the request. */
    revokeAcmeExternalAccountBinding: bindOperation(
      revokeAcmeExternalAccountBindingOperation(),
    ),
    /** Revokes a public ACM certificate. You can only revoke certificates that have been previously exported. */
    revokeCertificate: bindOperation(revokeCertificateOperation()),
    /** Revokes an AWS Certificate Manager (ACM) certificate in a member account of the caller's organization, and returns the ARN of the revoked certificate. ACM applies the rules of its RevokeCertificate operation, including which certificates it can revoke. For details, see RevokeCertificate in the AWS Certificate Manager API Reference. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see RenewMemberCertificate. */
    revokeMemberCertificate: bindOperation(revokeMemberCertificateOperation()),
    /** Revokes a certificate that a private certificate authority (CA) in a member account of the caller's organization issued. AWS Private Certificate Authority (AWS Private CA) applies the rules of its RevokeCertificate operation, including which certificates it can revoke. For details, see RevokeCertificate in the AWS Private CA API Reference. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see UpdateMemberCertificateAuthority. Success means AWS accepted the request. */
    revokeMemberIssuedCertificate: bindOperation(
      revokeMemberIssuedCertificateOperation(),
    ),
    /** Retrieves a list of certificates matching search criteria. You can filter certificates by X.509 attributes and ACM specific properties like certificate status, type and renewal eligibility. This operation provides more flexible filtering than ListCertificates by supporting complex filter statements. This call returns one page. Use searchCertificatesPages to read subsequent pages. */
    searchCertificates: bindOperation(searchCertificatesOperationDefinition),
    /** Searches Certificate inventory for organizations and returns one page of certificates, with the number that match. The certificate inventory is the set of certificates observed in the organization's accounts. Filter combines typed predicates with And, Or, and Not. Omit it to search every certificate. These limits apply: - An And or Or list holds 1 to 15 statements. - Statements nest at most 3 levels deep. Filter itself is level 1, and each statement inside an And, Or, or Not is one level deeper. For example, an And of Not statements that each hold a predicate is 3 levels deep. - A filter holds at most 20 predicates in total. Results are sorted by NotAfter, latest first, unless SortBy and SortOrder say otherwise. To read the next page, repeat the request with the NextToken from the previous response. Keep the same Filter, SortBy, and SortOrder. A NextToken from a search with a different Filter, SortBy, or SortOrder returns ValidationException. The caller must be the organization's management account or its delegated administrator. If the caller's account is not in an organization, or the caller is neither of these accounts, the operation returns AccessDeniedException. The message names the unmet condition. Before the first PutInventoryConfiguration call, the operation returns ResourceNotFoundException. Until then, only the management account can call it; a delegated administrator receives AccessDeniedException. This call returns one page. Use searchInventoryPages to read subsequent pages. */
    searchInventory: bindOperation(searchInventoryOperationDefinition),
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
    /** Updates the status or the revocation configuration of a private certificate authority (CA) in a member account of the caller's organization. AWS Private Certificate Authority (AWS Private CA) applies the rules of its UpdateCertificateAuthority operation, including which status changes and revocation settings it accepts. For details, see UpdateCertificateAuthority in the AWS Private CA API Reference. A parameter you omit is not sent to AWS Private CA, so that setting is unchanged. AWS Private CA writes CRLs to the Amazon S3 bucket named by S3BucketName in its own CrlConfiguration, which you set with AWS Private CA in the member account. The caller must be the organization's management account or its delegated administrator. The operation acts in the member account and Region that the certificate authority ARN names. It returns AccessDeniedException in these cases, and, except where noted, the message names the unmet condition: - The caller's account is not in an organization, or the organization is not active in AWS Certificate Manager. - The caller is neither the management account nor the delegated administrator. - The certificate authority is in the caller's own account. Call the AWS Private CA operation in that account instead. - The organization has no certificate inventory configuration. - Certificate actions for organizations are turned off. Certificate actions are the operations that act on certificates and certificate authorities in member accounts. Turn them on with LifecycleManagement in PutInventoryConfiguration. - The certificate authority's Region is outside the RegionalScope of the configuration. - The certificate authority's account is not an active member of the organization, or is outside the AccountScope of the configuration. - The Regions enabled for the certificate authority's account are not recorded yet. - AWS Certificate Manager is not authorized to act in the certificate authority's account, because the account is not in the organization or access setup there has not finished. If member operations are not available in the Region you call, the operation returns AccessDeniedException with the message Unauthorized, before any of the checks above. An ARN that is malformed, does not name an AWS Private CA certificate authority, is in another partition, or names an unknown Region also returns AccessDeniedException with the message Unauthorized. A call outside the organization's home Region returns ResourceNotFoundException, and the message names the home Region. A certificate authority ARN whose Region is not enabled for its account, or where AWS Private CA is not available, returns ValidationException. A certificate authority ARN that is too long for the operation to act on, even within the length limit of CertificateAuthorityArn, also returns ValidationException. Errors that AWS Private CA returns in the member account are returned as these errors: - ResourceNotFoundException: AWS Private CA did not find the certificate authority. - ConflictException: AWS Private CA reports a conflict, such as a certificate authority state that does not allow the change. - ValidationException: AWS Private CA rejects the request, or reports that a quota is reached. - ThrottlingException: AWS Private CA throttles the call. Any other error returns InternalServerException. Success means AWS accepted the request. */
    updateMemberCertificateAuthority: bindOperation(
      updateMemberCertificateAuthorityOperation(),
    ),
    /** Updates the options of an AWS Certificate Manager (ACM) certificate in a member account of the caller's organization. ACM applies the rules of its UpdateCertificateOptions operation, including which options can change after a certificate is created. For details, see UpdateCertificateOptions in the AWS Certificate Manager API Reference. An option you omit is not sent to ACM, so it is unchanged. A request that sets neither Export nor ValidationMethod returns ValidationException. The caller must be the organization's management account or its delegated administrator, Certificate actions for organizations must be on, and the call must be made in the organization's home Region. For every check and error, see RenewMemberCertificate. Success means AWS accepted the request. */
    updateMemberCertificateOptions: bindOperation(
      updateMemberCertificateOptionsOperation(),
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
    listInventoryFindingsPages: bindOperationPages(
      listInventoryFindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInventoryRelatedResourcesPages: bindOperationPages(
      listInventoryRelatedResourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInventoryUsagesPages: bindOperationPages(
      listInventoryUsagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchCertificatesPages: bindOperationPages(
      searchCertificatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchInventoryPages: bindOperationPages(
      searchInventoryOperationDefinition,
    ),
  };
});
