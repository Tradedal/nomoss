import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptGrantRequest,
  AcceptGrantResponse,
  AccessDeniedException,
  AuthorizationException,
  CheckInLicenseRequest,
  CheckoutBorrowLicenseRequest,
  CheckoutBorrowLicenseResponse,
  CheckoutLicenseRequest,
  CheckoutLicenseResponse,
  ConflictException,
  CreateGrantRequest,
  CreateGrantResponse,
  CreateGrantVersionRequest,
  CreateGrantVersionResponse,
  CreateLicenseAssetGroupRequest,
  CreateLicenseAssetGroupResponse,
  CreateLicenseAssetRulesetRequest,
  CreateLicenseAssetRulesetResponse,
  CreateLicenseConfigurationRequest,
  CreateLicenseConfigurationResponse,
  CreateLicenseConversionTaskForResourceRequest,
  CreateLicenseConversionTaskForResourceResponse,
  CreateLicenseManagerReportGeneratorRequest,
  CreateLicenseManagerReportGeneratorResponse,
  CreateLicenseRequest,
  CreateLicenseResponse,
  CreateLicenseVersionRequest,
  CreateLicenseVersionResponse,
  CreateTokenRequest,
  CreateTokenResponse,
  DeleteGrantRequest,
  DeleteGrantResponse,
  DeleteLicenseAssetGroupRequest,
  DeleteLicenseAssetGroupResponse,
  DeleteLicenseAssetRulesetRequest,
  DeleteLicenseConfigurationRequest,
  DeleteLicenseManagerReportGeneratorRequest,
  DeleteLicenseRequest,
  DeleteLicenseResponse,
  DeleteTokenRequest,
  EntitlementNotAllowedException,
  ExtendLicenseConsumptionRequest,
  ExtendLicenseConsumptionResponse,
  FailedDependencyException,
  FilterLimitExceededException,
  GetAccessTokenRequest,
  GetAccessTokenResponse,
  GetGrantRequest,
  GetGrantResponse,
  GetLicenseAssetGroupRequest,
  GetLicenseAssetGroupResponse,
  GetLicenseAssetRulesetRequest,
  GetLicenseAssetRulesetResponse,
  GetLicenseConfigurationRequest,
  GetLicenseConfigurationResponse,
  GetLicenseConversionTaskRequest,
  GetLicenseConversionTaskResponse,
  GetLicenseManagerReportGeneratorRequest,
  GetLicenseManagerReportGeneratorResponse,
  GetLicenseRequest,
  GetLicenseResponse,
  GetLicenseUsageRequest,
  GetLicenseUsageResponse,
  GetServiceSettingsRequest,
  GetServiceSettingsResponse,
  InvalidParameterValueException,
  InvalidResourceStateException,
  LicenseUsageException,
  ListAssetsForLicenseAssetGroupRequest,
  ListAssetsForLicenseAssetGroupResponse,
  ListAssociationsForLicenseConfigurationRequest,
  ListAssociationsForLicenseConfigurationResponse,
  ListDistributedGrantsRequest,
  ListDistributedGrantsResponse,
  ListFailuresForLicenseConfigurationOperationsRequest,
  ListFailuresForLicenseConfigurationOperationsResponse,
  ListLicenseAssetGroupsRequest,
  ListLicenseAssetGroupsResponse,
  ListLicenseAssetRulesetsRequest,
  ListLicenseAssetRulesetsResponse,
  ListLicenseConfigurationsForOrganizationRequest,
  ListLicenseConfigurationsForOrganizationResponse,
  ListLicenseConfigurationsRequest,
  ListLicenseConfigurationsResponse,
  ListLicenseConversionTasksRequest,
  ListLicenseConversionTasksResponse,
  ListLicenseManagerReportGeneratorsRequest,
  ListLicenseManagerReportGeneratorsResponse,
  ListLicenseSpecificationsForResourceRequest,
  ListLicenseSpecificationsForResourceResponse,
  ListLicensesRequest,
  ListLicensesResponse,
  ListLicenseVersionsRequest,
  ListLicenseVersionsResponse,
  ListReceivedGrantsForOrganizationRequest,
  ListReceivedGrantsForOrganizationResponse,
  ListReceivedGrantsRequest,
  ListReceivedGrantsResponse,
  ListReceivedLicensesForOrganizationRequest,
  ListReceivedLicensesForOrganizationResponse,
  ListReceivedLicensesRequest,
  ListReceivedLicensesResponse,
  ListResourceInventoryRequest,
  ListResourceInventoryResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTokensRequest,
  ListTokensResponse,
  ListUsageForLicenseConfigurationRequest,
  ListUsageForLicenseConfigurationResponse,
  NoEntitlementsAllowedException,
  RateLimitExceededException,
  RedirectException,
  RejectGrantRequest,
  RejectGrantResponse,
  ResourceLimitExceededException,
  ResourceNotFoundException,
  ServerInternalException,
  TagResourceRequest,
  UnsupportedDigitalSignatureMethodException,
  UntagResourceRequest,
  UpdateLicenseAssetGroupRequest,
  UpdateLicenseAssetGroupResponse,
  UpdateLicenseAssetRulesetRequest,
  UpdateLicenseAssetRulesetResponse,
  UpdateLicenseConfigurationRequest,
  UpdateLicenseManagerReportGeneratorRequest,
  UpdateLicenseSpecificationsForResourceRequest,
  UpdateServiceSettingsRequest,
  ValidationException,
} from "./schemas.js";

export const licenseManagerService: AwsServiceDefinition = {
  service: "com.amazonaws.licensemanager#AWSLicenseManager",
  version: "2018-08-01",
  protocol: "awsJson1_1",
  signingName: "license-manager",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager-fips.{region}.api.amazonwebservices.eu",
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

const licenseManagerErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  code: "InvalidParameterValueProvided",
  retryable: null,
  schema: InvalidParameterValueException,
};

const licenseManagerErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  code: "ResourceLimitExceeded",
  retryable: null,
  schema: ResourceLimitExceededException,
};

const licenseManagerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const licenseManagerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "ServiceAccessDenied",
  retryable: null,
  schema: AccessDeniedException,
};

const licenseManagerErrorAuthorizationException = {
  name: "AuthorizationException",
  code: "AuthorizationFailure",
  retryable: null,
  schema: AuthorizationException,
};

const licenseManagerErrorRateLimitExceededException = {
  name: "RateLimitExceededException",
  code: "RateLimitExceeded",
  retryable: null,
  schema: RateLimitExceededException,
};

const licenseManagerErrorServerInternalException = {
  name: "ServerInternalException",
  code: "InternalError",
  retryable: null,
  schema: ServerInternalException,
};

const licenseManagerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "InvalidResource.NotFound",
  retryable: null,
  schema: ResourceNotFoundException,
};

const licenseManagerErrorConflictException = {
  name: "ConflictException",
  code: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const licenseManagerErrorRedirectException = {
  name: "RedirectException",
  retryable: null,
  schema: RedirectException,
};

const licenseManagerErrorEntitlementNotAllowedException = {
  name: "EntitlementNotAllowedException",
  retryable: null,
  schema: EntitlementNotAllowedException,
};

const licenseManagerErrorNoEntitlementsAllowedException = {
  name: "NoEntitlementsAllowedException",
  retryable: null,
  schema: NoEntitlementsAllowedException,
};

const licenseManagerErrorUnsupportedDigitalSignatureMethodException = {
  name: "UnsupportedDigitalSignatureMethodException",
  retryable: null,
  schema: UnsupportedDigitalSignatureMethodException,
};

const licenseManagerErrorFilterLimitExceededException = {
  name: "FilterLimitExceededException",
  code: "FilterLimitExceeded",
  retryable: null,
  schema: FilterLimitExceededException,
};

const licenseManagerErrorFailedDependencyException = {
  name: "FailedDependencyException",
  code: "FailedDependency",
  retryable: null,
  schema: FailedDependencyException,
};

const licenseManagerErrorInvalidResourceStateException = {
  name: "InvalidResourceStateException",
  code: "InvalidResourceState",
  retryable: null,
  schema: InvalidResourceStateException,
};

const licenseManagerErrorLicenseUsageException = {
  name: "LicenseUsageException",
  code: "LicenseUsageFailure",
  retryable: null,
  schema: LicenseUsageException,
};

const acceptGrantOperation = () =>
  ({
    name: "AcceptGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.AcceptGrant",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AcceptGrantRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AcceptGrantRequest,
    output: AcceptGrantResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const checkInLicenseOperation = () =>
  ({
    name: "CheckInLicense",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CheckInLicense",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CheckInLicenseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CheckInLicenseRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorConflictException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const checkoutBorrowLicenseOperation = () =>
  ({
    name: "CheckoutBorrowLicense",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CheckoutBorrowLicense",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CheckoutBorrowLicenseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CheckoutBorrowLicenseRequest,
    output: CheckoutBorrowLicenseResponse,
    errors: [
      licenseManagerErrorRedirectException,
      licenseManagerErrorEntitlementNotAllowedException,
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorNoEntitlementsAllowedException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorUnsupportedDigitalSignatureMethodException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const checkoutLicenseOperation = () =>
  ({
    name: "CheckoutLicense",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CheckoutLicense",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CheckoutLicenseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CheckoutLicenseRequest,
    output: CheckoutLicenseResponse,
    errors: [
      licenseManagerErrorRedirectException,
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorNoEntitlementsAllowedException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorUnsupportedDigitalSignatureMethodException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const createGrantOperation = () =>
  ({
    name: "CreateGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CreateGrant",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateGrantRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGrantRequest,
    output: CreateGrantResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const createGrantVersionOperation = () =>
  ({
    name: "CreateGrantVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CreateGrantVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateGrantVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGrantVersionRequest,
    output: CreateGrantVersionResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const createLicenseOperation = () =>
  ({
    name: "CreateLicense",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CreateLicense",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateLicenseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLicenseRequest,
    output: CreateLicenseResponse,
    errors: [
      licenseManagerErrorRedirectException,
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const createLicenseAssetGroupOperation = () =>
  ({
    name: "CreateLicenseAssetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CreateLicenseAssetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateLicenseAssetGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLicenseAssetGroupRequest,
    output: CreateLicenseAssetGroupResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const createLicenseAssetRulesetOperation = () =>
  ({
    name: "CreateLicenseAssetRuleset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CreateLicenseAssetRuleset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateLicenseAssetRulesetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLicenseAssetRulesetRequest,
    output: CreateLicenseAssetRulesetResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const createLicenseConfigurationOperation = () =>
  ({
    name: "CreateLicenseConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CreateLicenseConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateLicenseConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLicenseConfigurationRequest,
    output: CreateLicenseConfigurationResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const createLicenseConversionTaskForResourceOperation = () =>
  ({
    name: "CreateLicenseConversionTaskForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLicenseManager.CreateLicenseConversionTaskForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateLicenseConversionTaskForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLicenseConversionTaskForResourceRequest,
    output: CreateLicenseConversionTaskForResourceResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const createLicenseManagerReportGeneratorOperation = () =>
  ({
    name: "CreateLicenseManagerReportGenerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CreateLicenseManagerReportGenerator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateLicenseManagerReportGeneratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLicenseManagerReportGeneratorRequest,
    output: CreateLicenseManagerReportGeneratorResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const createLicenseVersionOperation = () =>
  ({
    name: "CreateLicenseVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CreateLicenseVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateLicenseVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLicenseVersionRequest,
    output: CreateLicenseVersionResponse,
    errors: [
      licenseManagerErrorRedirectException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorConflictException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const createTokenOperation = () =>
  ({
    name: "CreateToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.CreateToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateTokenRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTokenRequest,
    output: CreateTokenResponse,
    errors: [
      licenseManagerErrorRedirectException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const deleteGrantOperation = () =>
  ({
    name: "DeleteGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.DeleteGrant",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteGrantRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteGrantRequest,
    output: DeleteGrantResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const deleteLicenseOperation = () =>
  ({
    name: "DeleteLicense",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.DeleteLicense",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteLicenseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteLicenseRequest,
    output: DeleteLicenseResponse,
    errors: [
      licenseManagerErrorRedirectException,
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorConflictException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const deleteLicenseAssetGroupOperation = () =>
  ({
    name: "DeleteLicenseAssetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.DeleteLicenseAssetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteLicenseAssetGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteLicenseAssetGroupRequest,
    output: DeleteLicenseAssetGroupResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const deleteLicenseAssetRulesetOperation = () =>
  ({
    name: "DeleteLicenseAssetRuleset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.DeleteLicenseAssetRuleset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteLicenseAssetRulesetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteLicenseAssetRulesetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const deleteLicenseConfigurationOperation = () =>
  ({
    name: "DeleteLicenseConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.DeleteLicenseConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteLicenseConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteLicenseConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const deleteLicenseManagerReportGeneratorOperation = () =>
  ({
    name: "DeleteLicenseManagerReportGenerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.DeleteLicenseManagerReportGenerator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteLicenseManagerReportGeneratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteLicenseManagerReportGeneratorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const deleteTokenOperation = () =>
  ({
    name: "DeleteToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.DeleteToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTokenRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTokenRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      licenseManagerErrorRedirectException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const extendLicenseConsumptionOperation = () =>
  ({
    name: "ExtendLicenseConsumption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ExtendLicenseConsumption",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ExtendLicenseConsumptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ExtendLicenseConsumptionRequest,
    output: ExtendLicenseConsumptionResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const getAccessTokenOperation = () =>
  ({
    name: "GetAccessToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.GetAccessToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetAccessTokenRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAccessTokenRequest,
    output: GetAccessTokenResponse,
    errors: [
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const getGrantOperation = () =>
  ({
    name: "GetGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.GetGrant",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetGrantRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetGrantRequest,
    output: GetGrantResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const getLicenseOperation = () =>
  ({
    name: "GetLicense",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.GetLicense",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetLicenseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLicenseRequest,
    output: GetLicenseResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const getLicenseAssetGroupOperation = () =>
  ({
    name: "GetLicenseAssetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.GetLicenseAssetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetLicenseAssetGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLicenseAssetGroupRequest,
    output: GetLicenseAssetGroupResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const getLicenseAssetRulesetOperation = () =>
  ({
    name: "GetLicenseAssetRuleset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.GetLicenseAssetRuleset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetLicenseAssetRulesetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLicenseAssetRulesetRequest,
    output: GetLicenseAssetRulesetResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const getLicenseConfigurationOperation = () =>
  ({
    name: "GetLicenseConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.GetLicenseConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetLicenseConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLicenseConfigurationRequest,
    output: GetLicenseConfigurationResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const getLicenseConversionTaskOperation = () =>
  ({
    name: "GetLicenseConversionTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.GetLicenseConversionTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetLicenseConversionTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLicenseConversionTaskRequest,
    output: GetLicenseConversionTaskResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const getLicenseManagerReportGeneratorOperation = () =>
  ({
    name: "GetLicenseManagerReportGenerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.GetLicenseManagerReportGenerator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetLicenseManagerReportGeneratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLicenseManagerReportGeneratorRequest,
    output: GetLicenseManagerReportGeneratorResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const getLicenseUsageOperation = () =>
  ({
    name: "GetLicenseUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.GetLicenseUsage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetLicenseUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLicenseUsageRequest,
    output: GetLicenseUsageResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const getServiceSettingsOperation = () =>
  ({
    name: "GetServiceSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.GetServiceSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetServiceSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetServiceSettingsRequest,
    output: GetServiceSettingsResponse,
    errors: [
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listAssetsForLicenseAssetGroupOperation = () =>
  ({
    name: "ListAssetsForLicenseAssetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListAssetsForLicenseAssetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListAssetsForLicenseAssetGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAssetsForLicenseAssetGroupRequest,
    output: ListAssetsForLicenseAssetGroupResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listAssociationsForLicenseConfigurationOperation = () =>
  ({
    name: "ListAssociationsForLicenseConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLicenseManager.ListAssociationsForLicenseConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListAssociationsForLicenseConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAssociationsForLicenseConfigurationRequest,
    output: ListAssociationsForLicenseConfigurationResponse,
    errors: [
      licenseManagerErrorFilterLimitExceededException,
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listDistributedGrantsOperation = () =>
  ({
    name: "ListDistributedGrants",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListDistributedGrants",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListDistributedGrantsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDistributedGrantsRequest,
    output: ListDistributedGrantsResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listFailuresForLicenseConfigurationOperationsOperation = () =>
  ({
    name: "ListFailuresForLicenseConfigurationOperations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLicenseManager.ListFailuresForLicenseConfigurationOperations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListFailuresForLicenseConfigurationOperationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFailuresForLicenseConfigurationOperationsRequest,
    output: ListFailuresForLicenseConfigurationOperationsResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listLicenseAssetGroupsOperation = () =>
  ({
    name: "ListLicenseAssetGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListLicenseAssetGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListLicenseAssetGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLicenseAssetGroupsRequest,
    output: ListLicenseAssetGroupsResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listLicenseAssetRulesetsOperation = () =>
  ({
    name: "ListLicenseAssetRulesets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListLicenseAssetRulesets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListLicenseAssetRulesetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLicenseAssetRulesetsRequest,
    output: ListLicenseAssetRulesetsResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listLicenseConfigurationsOperation = () =>
  ({
    name: "ListLicenseConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListLicenseConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListLicenseConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLicenseConfigurationsRequest,
    output: ListLicenseConfigurationsResponse,
    errors: [
      licenseManagerErrorFilterLimitExceededException,
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listLicenseConfigurationsForOrganizationOperation = () =>
  ({
    name: "ListLicenseConfigurationsForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLicenseManager.ListLicenseConfigurationsForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListLicenseConfigurationsForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLicenseConfigurationsForOrganizationRequest,
    output: ListLicenseConfigurationsForOrganizationResponse,
    errors: [
      licenseManagerErrorFilterLimitExceededException,
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listLicenseConversionTasksOperation = () =>
  ({
    name: "ListLicenseConversionTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListLicenseConversionTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListLicenseConversionTasksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLicenseConversionTasksRequest,
    output: ListLicenseConversionTasksResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listLicenseManagerReportGeneratorsOperation = () =>
  ({
    name: "ListLicenseManagerReportGenerators",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListLicenseManagerReportGenerators",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListLicenseManagerReportGeneratorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLicenseManagerReportGeneratorsRequest,
    output: ListLicenseManagerReportGeneratorsResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listLicenseSpecificationsForResourceOperation = () =>
  ({
    name: "ListLicenseSpecificationsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListLicenseSpecificationsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListLicenseSpecificationsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLicenseSpecificationsForResourceRequest,
    output: ListLicenseSpecificationsForResourceResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listLicenseVersionsOperation = () =>
  ({
    name: "ListLicenseVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListLicenseVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListLicenseVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLicenseVersionsRequest,
    output: ListLicenseVersionsResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listLicensesOperation = () =>
  ({
    name: "ListLicenses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListLicenses",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListLicensesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLicensesRequest,
    output: ListLicensesResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listReceivedGrantsOperation = () =>
  ({
    name: "ListReceivedGrants",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListReceivedGrants",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListReceivedGrantsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListReceivedGrantsRequest,
    output: ListReceivedGrantsResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listReceivedGrantsForOrganizationOperation = () =>
  ({
    name: "ListReceivedGrantsForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListReceivedGrantsForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListReceivedGrantsForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListReceivedGrantsForOrganizationRequest,
    output: ListReceivedGrantsForOrganizationResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listReceivedLicensesOperation = () =>
  ({
    name: "ListReceivedLicenses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListReceivedLicenses",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListReceivedLicensesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListReceivedLicensesRequest,
    output: ListReceivedLicensesResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listReceivedLicensesForOrganizationOperation = () =>
  ({
    name: "ListReceivedLicensesForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListReceivedLicensesForOrganization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListReceivedLicensesForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListReceivedLicensesForOrganizationRequest,
    output: ListReceivedLicensesForOrganizationResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listResourceInventoryOperation = () =>
  ({
    name: "ListResourceInventory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListResourceInventory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListResourceInventoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResourceInventoryRequest,
    output: ListResourceInventoryResponse,
    errors: [
      licenseManagerErrorFilterLimitExceededException,
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorFailedDependencyException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListTagsForResource",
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
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listTokensOperation = () =>
  ({
    name: "ListTokens",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListTokens",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListTokensRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTokensRequest,
    output: ListTokensResponse,
    errors: [
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const listUsageForLicenseConfigurationOperation = () =>
  ({
    name: "ListUsageForLicenseConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.ListUsageForLicenseConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListUsageForLicenseConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListUsageForLicenseConfigurationRequest,
    output: ListUsageForLicenseConfigurationResponse,
    errors: [
      licenseManagerErrorFilterLimitExceededException,
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const rejectGrantOperation = () =>
  ({
    name: "RejectGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.RejectGrant",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RejectGrantRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RejectGrantRequest,
    output: RejectGrantResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.TagResource",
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
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.UntagResource",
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
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const updateLicenseAssetGroupOperation = () =>
  ({
    name: "UpdateLicenseAssetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.UpdateLicenseAssetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateLicenseAssetGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateLicenseAssetGroupRequest,
    output: UpdateLicenseAssetGroupResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const updateLicenseAssetRulesetOperation = () =>
  ({
    name: "UpdateLicenseAssetRuleset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.UpdateLicenseAssetRuleset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateLicenseAssetRulesetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateLicenseAssetRulesetRequest,
    output: UpdateLicenseAssetRulesetResponse,
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const updateLicenseConfigurationOperation = () =>
  ({
    name: "UpdateLicenseConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.UpdateLicenseConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateLicenseConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateLicenseConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorConflictException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const updateLicenseManagerReportGeneratorOperation = () =>
  ({
    name: "UpdateLicenseManagerReportGenerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.UpdateLicenseManagerReportGenerator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateLicenseManagerReportGeneratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateLicenseManagerReportGeneratorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorResourceLimitExceededException,
      licenseManagerErrorResourceNotFoundException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const updateLicenseSpecificationsForResourceOperation = () =>
  ({
    name: "UpdateLicenseSpecificationsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLicenseManager.UpdateLicenseSpecificationsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateLicenseSpecificationsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateLicenseSpecificationsForResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorInvalidResourceStateException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorConflictException,
      licenseManagerErrorLicenseUsageException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

const updateServiceSettingsOperation = () =>
  ({
    name: "UpdateServiceSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLicenseManager.UpdateServiceSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateServiceSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateServiceSettingsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      licenseManagerErrorInvalidParameterValueException,
      licenseManagerErrorValidationException,
      licenseManagerErrorAccessDeniedException,
      licenseManagerErrorAuthorizationException,
      licenseManagerErrorConflictException,
      licenseManagerErrorRateLimitExceededException,
      licenseManagerErrorServerInternalException,
    ],
  }) as const;

/** Accepts the specified grant. */
export const makeAcceptGrant = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(acceptGrantOperation()),
  );

/** Checks in the specified license. Check in a license when it is no longer in use. Success means AWS accepted the request. */
export const makeCheckInLicense = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(checkInLicenseOperation()),
  );

/** Checks out the specified license for offline use. */
export const makeCheckoutBorrowLicense = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(checkoutBorrowLicenseOperation()),
  );

/** Checks out the specified license. */
export const makeCheckoutLicense = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(checkoutLicenseOperation()),
  );

/** Creates a grant for the specified license. A grant shares the use of license entitlements with a specific Amazon Web Services account, an organization, or an organizational unit (OU). For more information, see Granted licenses in License Manager in the License Manager User Guide. */
export const makeCreateGrant = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(createGrantOperation()),
  );

/** Creates a new version of the specified grant. For more information, see Granted licenses in License Manager in the License Manager User Guide. */
export const makeCreateGrantVersion = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(createGrantVersionOperation()),
  );

/** Creates a license. */
export const makeCreateLicense = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(createLicenseOperation()),
  );

/** Creates a license asset group. */
export const makeCreateLicenseAssetGroup = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      createLicenseAssetGroupOperation(),
    ),
  );

/** Creates a license asset ruleset. */
export const makeCreateLicenseAssetRuleset = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      createLicenseAssetRulesetOperation(),
    ),
  );

/** Creates a license configuration. */
export const makeCreateLicenseConfiguration = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      createLicenseConfigurationOperation(),
    ),
  );

/** Creates a new license conversion task. */
export const makeCreateLicenseConversionTaskForResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      createLicenseConversionTaskForResourceOperation(),
    ),
  );

/** Creates a report generator. */
export const makeCreateLicenseManagerReportGenerator = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      createLicenseManagerReportGeneratorOperation(),
    ),
  );

/** Creates a new version of the specified license. */
export const makeCreateLicenseVersion = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(createLicenseVersionOperation()),
  );

/** Creates a long-lived token. */
export const makeCreateToken = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(createTokenOperation()),
  );

/** Deletes the specified grant. */
export const makeDeleteGrant = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(deleteGrantOperation()),
  );

/** Deletes the specified license. */
export const makeDeleteLicense = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(deleteLicenseOperation()),
  );

/** Deletes a license asset group. */
export const makeDeleteLicenseAssetGroup = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      deleteLicenseAssetGroupOperation(),
    ),
  );

/** Deletes a license asset ruleset. Success means AWS accepted the request. */
export const makeDeleteLicenseAssetRuleset = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      deleteLicenseAssetRulesetOperation(),
    ),
  );

/** Deletes the specified license configuration. Success means AWS accepted the request. */
export const makeDeleteLicenseConfiguration = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      deleteLicenseConfigurationOperation(),
    ),
  );

/** Deletes the specified report generator. Success means AWS accepted the request. */
export const makeDeleteLicenseManagerReportGenerator = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      deleteLicenseManagerReportGeneratorOperation(),
    ),
  );

/** Deletes the specified token. Must be called in the license home Region. Success means AWS accepted the request. */
export const makeDeleteToken = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(deleteTokenOperation()),
  );

/** Extends the expiration date for license consumption. */
export const makeExtendLicenseConsumption = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      extendLicenseConsumptionOperation(),
    ),
  );

/** Gets a temporary access token to use with AssumeRoleWithWebIdentity. Access tokens are valid for one hour. */
export const makeGetAccessToken = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getAccessTokenOperation()),
  );

/** Gets detailed information about the specified grant. */
export const makeGetGrant = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getGrantOperation()),
  );

/** Gets detailed information about the specified license. */
export const makeGetLicense = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getLicenseOperation()),
  );

/** Gets a license asset group. */
export const makeGetLicenseAssetGroup = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getLicenseAssetGroupOperation()),
  );

/** Gets a license asset ruleset. */
export const makeGetLicenseAssetRuleset = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getLicenseAssetRulesetOperation()),
  );

/** Gets detailed information about the specified license configuration. */
export const makeGetLicenseConfiguration = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      getLicenseConfigurationOperation(),
    ),
  );

/** Gets information about the specified license type conversion task. */
export const makeGetLicenseConversionTask = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      getLicenseConversionTaskOperation(),
    ),
  );

/** Gets information about the specified report generator. */
export const makeGetLicenseManagerReportGenerator = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      getLicenseManagerReportGeneratorOperation(),
    ),
  );

/** Gets detailed information about the usage of the specified license. */
export const makeGetLicenseUsage = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getLicenseUsageOperation()),
  );

/** Gets the License Manager settings for the current Region. */
export const makeGetServiceSettings = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getServiceSettingsOperation()),
  );

/** Lists assets for a license asset group. */
export const makeListAssetsForLicenseAssetGroup = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listAssetsForLicenseAssetGroupOperation(),
    ),
  );

/** Lists the resource associations for the specified license configuration. */
export const makeListAssociationsForLicenseConfiguration = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listAssociationsForLicenseConfigurationOperation(),
    ),
  );

/** Lists the grants distributed for the specified license. */
export const makeListDistributedGrants = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listDistributedGrantsOperation()),
  );

/** Lists the license configuration operations that failed. */
export const makeListFailuresForLicenseConfigurationOperations = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listFailuresForLicenseConfigurationOperationsOperation(),
    ),
  );

/** Lists license asset groups. */
export const makeListLicenseAssetGroups = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listLicenseAssetGroupsOperation()),
  );

/** Lists license asset rulesets. */
export const makeListLicenseAssetRulesets = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseAssetRulesetsOperation(),
    ),
  );

/** Lists the license configurations for your account. */
export const makeListLicenseConfigurations = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseConfigurationsOperation(),
    ),
  );

/** Lists license configurations for an organization. */
export const makeListLicenseConfigurationsForOrganization = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseConfigurationsForOrganizationOperation(),
    ),
  );

/** Lists the license type conversion tasks for your account. */
export const makeListLicenseConversionTasks = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseConversionTasksOperation(),
    ),
  );

/** Lists the report generators for your account. */
export const makeListLicenseManagerReportGenerators = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseManagerReportGeneratorsOperation(),
    ),
  );

/** Describes the license configurations for the specified resource. */
export const makeListLicenseSpecificationsForResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseSpecificationsForResourceOperation(),
    ),
  );

/** Lists all versions of the specified license. */
export const makeListLicenseVersions = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listLicenseVersionsOperation()),
  );

/** Lists the licenses for your account. */
export const makeListLicenses = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listLicensesOperation()),
  );

/** Lists grants that are received. Received grants are grants created while specifying the recipient as this Amazon Web Services account, your organization, or an organizational unit (OU) to which this member account belongs. */
export const makeListReceivedGrants = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listReceivedGrantsOperation()),
  );

/** Lists the grants received for all accounts in the organization. */
export const makeListReceivedGrantsForOrganization = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listReceivedGrantsForOrganizationOperation(),
    ),
  );

/** Lists received licenses. */
export const makeListReceivedLicenses = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listReceivedLicensesOperation()),
  );

/** Lists the licenses received for all accounts in the organization. */
export const makeListReceivedLicensesForOrganization = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listReceivedLicensesForOrganizationOperation(),
    ),
  );

/** Lists resources managed using Systems Manager inventory. */
export const makeListResourceInventory = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listResourceInventoryOperation()),
  );

/** Lists the tags for the specified resource. For more information about tagging support in License Manager, see the TagResource operation. */
export const makeListTagsForResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listTagsForResourceOperation()),
  );

/** Lists your tokens. */
export const makeListTokens = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listTokensOperation()),
  );

/** Lists all license usage records for a license configuration, displaying license consumption details by resource at a selected point in time. Use this action to audit the current license consumption for any license inventory and configuration. */
export const makeListUsageForLicenseConfiguration = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listUsageForLicenseConfigurationOperation(),
    ),
  );

/** Rejects the specified grant. */
export const makeRejectGrant = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(rejectGrantOperation()),
  );

/** Adds the specified tags to the specified resource. The following resources support tagging in License Manager: Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(untagResourceOperation()),
  );

/** Updates a license asset group. */
export const makeUpdateLicenseAssetGroup = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      updateLicenseAssetGroupOperation(),
    ),
  );

/** Updates a license asset ruleset. */
export const makeUpdateLicenseAssetRuleset = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      updateLicenseAssetRulesetOperation(),
    ),
  );

/** Modifies the attributes of an existing license configuration. Success means AWS accepted the request. */
export const makeUpdateLicenseConfiguration = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      updateLicenseConfigurationOperation(),
    ),
  );

/** Updates a report generator. Success means AWS accepted the request. */
export const makeUpdateLicenseManagerReportGenerator = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      updateLicenseManagerReportGeneratorOperation(),
    ),
  );

/** Adds or removes the specified license configurations for the specified Amazon Web Services resource. Success means AWS accepted the request. */
export const makeUpdateLicenseSpecificationsForResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      updateLicenseSpecificationsForResourceOperation(),
    ),
  );

/** Updates License Manager settings for the current Region. Success means AWS accepted the request. */
export const makeUpdateServiceSettings = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(updateServiceSettingsOperation()),
  );

/** The makeLicenseManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLicenseManagerClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(licenseManagerService);
    return {
      /** Accepts the specified grant. */
      acceptGrant: bindOperation(acceptGrantOperation()),
      /** Checks in the specified license. Check in a license when it is no longer in use. Success means AWS accepted the request. */
      checkInLicense: bindOperation(checkInLicenseOperation()),
      /** Checks out the specified license for offline use. */
      checkoutBorrowLicense: bindOperation(checkoutBorrowLicenseOperation()),
      /** Checks out the specified license. */
      checkoutLicense: bindOperation(checkoutLicenseOperation()),
      /** Creates a grant for the specified license. A grant shares the use of license entitlements with a specific Amazon Web Services account, an organization, or an organizational unit (OU). For more information, see Granted licenses in License Manager in the License Manager User Guide. */
      createGrant: bindOperation(createGrantOperation()),
      /** Creates a new version of the specified grant. For more information, see Granted licenses in License Manager in the License Manager User Guide. */
      createGrantVersion: bindOperation(createGrantVersionOperation()),
      /** Creates a license. */
      createLicense: bindOperation(createLicenseOperation()),
      /** Creates a license asset group. */
      createLicenseAssetGroup: bindOperation(
        createLicenseAssetGroupOperation(),
      ),
      /** Creates a license asset ruleset. */
      createLicenseAssetRuleset: bindOperation(
        createLicenseAssetRulesetOperation(),
      ),
      /** Creates a license configuration. */
      createLicenseConfiguration: bindOperation(
        createLicenseConfigurationOperation(),
      ),
      /** Creates a new license conversion task. */
      createLicenseConversionTaskForResource: bindOperation(
        createLicenseConversionTaskForResourceOperation(),
      ),
      /** Creates a report generator. */
      createLicenseManagerReportGenerator: bindOperation(
        createLicenseManagerReportGeneratorOperation(),
      ),
      /** Creates a new version of the specified license. */
      createLicenseVersion: bindOperation(createLicenseVersionOperation()),
      /** Creates a long-lived token. */
      createToken: bindOperation(createTokenOperation()),
      /** Deletes the specified grant. */
      deleteGrant: bindOperation(deleteGrantOperation()),
      /** Deletes the specified license. */
      deleteLicense: bindOperation(deleteLicenseOperation()),
      /** Deletes a license asset group. */
      deleteLicenseAssetGroup: bindOperation(
        deleteLicenseAssetGroupOperation(),
      ),
      /** Deletes a license asset ruleset. Success means AWS accepted the request. */
      deleteLicenseAssetRuleset: bindOperation(
        deleteLicenseAssetRulesetOperation(),
      ),
      /** Deletes the specified license configuration. Success means AWS accepted the request. */
      deleteLicenseConfiguration: bindOperation(
        deleteLicenseConfigurationOperation(),
      ),
      /** Deletes the specified report generator. Success means AWS accepted the request. */
      deleteLicenseManagerReportGenerator: bindOperation(
        deleteLicenseManagerReportGeneratorOperation(),
      ),
      /** Deletes the specified token. Must be called in the license home Region. Success means AWS accepted the request. */
      deleteToken: bindOperation(deleteTokenOperation()),
      /** Extends the expiration date for license consumption. */
      extendLicenseConsumption: bindOperation(
        extendLicenseConsumptionOperation(),
      ),
      /** Gets a temporary access token to use with AssumeRoleWithWebIdentity. Access tokens are valid for one hour. */
      getAccessToken: bindOperation(getAccessTokenOperation()),
      /** Gets detailed information about the specified grant. */
      getGrant: bindOperation(getGrantOperation()),
      /** Gets detailed information about the specified license. */
      getLicense: bindOperation(getLicenseOperation()),
      /** Gets a license asset group. */
      getLicenseAssetGroup: bindOperation(getLicenseAssetGroupOperation()),
      /** Gets a license asset ruleset. */
      getLicenseAssetRuleset: bindOperation(getLicenseAssetRulesetOperation()),
      /** Gets detailed information about the specified license configuration. */
      getLicenseConfiguration: bindOperation(
        getLicenseConfigurationOperation(),
      ),
      /** Gets information about the specified license type conversion task. */
      getLicenseConversionTask: bindOperation(
        getLicenseConversionTaskOperation(),
      ),
      /** Gets information about the specified report generator. */
      getLicenseManagerReportGenerator: bindOperation(
        getLicenseManagerReportGeneratorOperation(),
      ),
      /** Gets detailed information about the usage of the specified license. */
      getLicenseUsage: bindOperation(getLicenseUsageOperation()),
      /** Gets the License Manager settings for the current Region. */
      getServiceSettings: bindOperation(getServiceSettingsOperation()),
      /** Lists assets for a license asset group. */
      listAssetsForLicenseAssetGroup: bindOperation(
        listAssetsForLicenseAssetGroupOperation(),
      ),
      /** Lists the resource associations for the specified license configuration. */
      listAssociationsForLicenseConfiguration: bindOperation(
        listAssociationsForLicenseConfigurationOperation(),
      ),
      /** Lists the grants distributed for the specified license. */
      listDistributedGrants: bindOperation(listDistributedGrantsOperation()),
      /** Lists the license configuration operations that failed. */
      listFailuresForLicenseConfigurationOperations: bindOperation(
        listFailuresForLicenseConfigurationOperationsOperation(),
      ),
      /** Lists license asset groups. */
      listLicenseAssetGroups: bindOperation(listLicenseAssetGroupsOperation()),
      /** Lists license asset rulesets. */
      listLicenseAssetRulesets: bindOperation(
        listLicenseAssetRulesetsOperation(),
      ),
      /** Lists the license configurations for your account. */
      listLicenseConfigurations: bindOperation(
        listLicenseConfigurationsOperation(),
      ),
      /** Lists license configurations for an organization. */
      listLicenseConfigurationsForOrganization: bindOperation(
        listLicenseConfigurationsForOrganizationOperation(),
      ),
      /** Lists the license type conversion tasks for your account. */
      listLicenseConversionTasks: bindOperation(
        listLicenseConversionTasksOperation(),
      ),
      /** Lists the report generators for your account. */
      listLicenseManagerReportGenerators: bindOperation(
        listLicenseManagerReportGeneratorsOperation(),
      ),
      /** Describes the license configurations for the specified resource. */
      listLicenseSpecificationsForResource: bindOperation(
        listLicenseSpecificationsForResourceOperation(),
      ),
      /** Lists all versions of the specified license. */
      listLicenseVersions: bindOperation(listLicenseVersionsOperation()),
      /** Lists the licenses for your account. */
      listLicenses: bindOperation(listLicensesOperation()),
      /** Lists grants that are received. Received grants are grants created while specifying the recipient as this Amazon Web Services account, your organization, or an organizational unit (OU) to which this member account belongs. */
      listReceivedGrants: bindOperation(listReceivedGrantsOperation()),
      /** Lists the grants received for all accounts in the organization. */
      listReceivedGrantsForOrganization: bindOperation(
        listReceivedGrantsForOrganizationOperation(),
      ),
      /** Lists received licenses. */
      listReceivedLicenses: bindOperation(listReceivedLicensesOperation()),
      /** Lists the licenses received for all accounts in the organization. */
      listReceivedLicensesForOrganization: bindOperation(
        listReceivedLicensesForOrganizationOperation(),
      ),
      /** Lists resources managed using Systems Manager inventory. */
      listResourceInventory: bindOperation(listResourceInventoryOperation()),
      /** Lists the tags for the specified resource. For more information about tagging support in License Manager, see the TagResource operation. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists your tokens. */
      listTokens: bindOperation(listTokensOperation()),
      /** Lists all license usage records for a license configuration, displaying license consumption details by resource at a selected point in time. Use this action to audit the current license consumption for any license inventory and configuration. */
      listUsageForLicenseConfiguration: bindOperation(
        listUsageForLicenseConfigurationOperation(),
      ),
      /** Rejects the specified grant. */
      rejectGrant: bindOperation(rejectGrantOperation()),
      /** Adds the specified tags to the specified resource. The following resources support tagging in License Manager: Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a license asset group. */
      updateLicenseAssetGroup: bindOperation(
        updateLicenseAssetGroupOperation(),
      ),
      /** Updates a license asset ruleset. */
      updateLicenseAssetRuleset: bindOperation(
        updateLicenseAssetRulesetOperation(),
      ),
      /** Modifies the attributes of an existing license configuration. Success means AWS accepted the request. */
      updateLicenseConfiguration: bindOperation(
        updateLicenseConfigurationOperation(),
      ),
      /** Updates a report generator. Success means AWS accepted the request. */
      updateLicenseManagerReportGenerator: bindOperation(
        updateLicenseManagerReportGeneratorOperation(),
      ),
      /** Adds or removes the specified license configurations for the specified Amazon Web Services resource. Success means AWS accepted the request. */
      updateLicenseSpecificationsForResource: bindOperation(
        updateLicenseSpecificationsForResourceOperation(),
      ),
      /** Updates License Manager settings for the current Region. Success means AWS accepted the request. */
      updateServiceSettings: bindOperation(updateServiceSettingsOperation()),
    };
  },
);
