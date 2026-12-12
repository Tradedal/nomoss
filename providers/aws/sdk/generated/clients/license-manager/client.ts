import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptGrantRequest as Schemas_AcceptGrantRequest,
  AcceptGrantResponse as Schemas_AcceptGrantResponse,
  AccessDeniedException as Schemas_AccessDeniedException,
  AuthorizationException as Schemas_AuthorizationException,
  CheckInLicenseRequest as Schemas_CheckInLicenseRequest,
  CheckoutBorrowLicenseRequest as Schemas_CheckoutBorrowLicenseRequest,
  CheckoutBorrowLicenseResponse as Schemas_CheckoutBorrowLicenseResponse,
  CheckoutLicenseRequest as Schemas_CheckoutLicenseRequest,
  CheckoutLicenseResponse as Schemas_CheckoutLicenseResponse,
  ConflictException as Schemas_ConflictException,
  CreateGrantRequest as Schemas_CreateGrantRequest,
  CreateGrantResponse as Schemas_CreateGrantResponse,
  CreateGrantVersionRequest as Schemas_CreateGrantVersionRequest,
  CreateGrantVersionResponse as Schemas_CreateGrantVersionResponse,
  CreateLicenseAssetGroupRequest as Schemas_CreateLicenseAssetGroupRequest,
  CreateLicenseAssetGroupResponse as Schemas_CreateLicenseAssetGroupResponse,
  CreateLicenseAssetRulesetRequest as Schemas_CreateLicenseAssetRulesetRequest,
  CreateLicenseAssetRulesetResponse as Schemas_CreateLicenseAssetRulesetResponse,
  CreateLicenseConfigurationRequest as Schemas_CreateLicenseConfigurationRequest,
  CreateLicenseConfigurationResponse as Schemas_CreateLicenseConfigurationResponse,
  CreateLicenseConversionTaskForResourceRequest as Schemas_CreateLicenseConversionTaskForResourceRequest,
  CreateLicenseConversionTaskForResourceResponse as Schemas_CreateLicenseConversionTaskForResourceResponse,
  CreateLicenseManagerReportGeneratorRequest as Schemas_CreateLicenseManagerReportGeneratorRequest,
  CreateLicenseManagerReportGeneratorResponse as Schemas_CreateLicenseManagerReportGeneratorResponse,
  CreateLicenseRequest as Schemas_CreateLicenseRequest,
  CreateLicenseResponse as Schemas_CreateLicenseResponse,
  CreateLicenseVersionRequest as Schemas_CreateLicenseVersionRequest,
  CreateLicenseVersionResponse as Schemas_CreateLicenseVersionResponse,
  CreateTokenRequest as Schemas_CreateTokenRequest,
  CreateTokenResponse as Schemas_CreateTokenResponse,
  DeleteGrantRequest as Schemas_DeleteGrantRequest,
  DeleteGrantResponse as Schemas_DeleteGrantResponse,
  DeleteLicenseAssetGroupRequest as Schemas_DeleteLicenseAssetGroupRequest,
  DeleteLicenseAssetGroupResponse as Schemas_DeleteLicenseAssetGroupResponse,
  DeleteLicenseAssetRulesetRequest as Schemas_DeleteLicenseAssetRulesetRequest,
  DeleteLicenseConfigurationRequest as Schemas_DeleteLicenseConfigurationRequest,
  DeleteLicenseManagerReportGeneratorRequest as Schemas_DeleteLicenseManagerReportGeneratorRequest,
  DeleteLicenseRequest as Schemas_DeleteLicenseRequest,
  DeleteLicenseResponse as Schemas_DeleteLicenseResponse,
  DeleteTokenRequest as Schemas_DeleteTokenRequest,
  EntitlementNotAllowedException as Schemas_EntitlementNotAllowedException,
  ExtendLicenseConsumptionRequest as Schemas_ExtendLicenseConsumptionRequest,
  ExtendLicenseConsumptionResponse as Schemas_ExtendLicenseConsumptionResponse,
  FailedDependencyException as Schemas_FailedDependencyException,
  FilterLimitExceededException as Schemas_FilterLimitExceededException,
  GetAccessTokenRequest as Schemas_GetAccessTokenRequest,
  GetAccessTokenResponse as Schemas_GetAccessTokenResponse,
  GetGrantRequest as Schemas_GetGrantRequest,
  GetGrantResponse as Schemas_GetGrantResponse,
  GetLicenseAssetGroupRequest as Schemas_GetLicenseAssetGroupRequest,
  GetLicenseAssetGroupResponse as Schemas_GetLicenseAssetGroupResponse,
  GetLicenseAssetRulesetRequest as Schemas_GetLicenseAssetRulesetRequest,
  GetLicenseAssetRulesetResponse as Schemas_GetLicenseAssetRulesetResponse,
  GetLicenseConfigurationRequest as Schemas_GetLicenseConfigurationRequest,
  GetLicenseConfigurationResponse as Schemas_GetLicenseConfigurationResponse,
  GetLicenseConversionTaskRequest as Schemas_GetLicenseConversionTaskRequest,
  GetLicenseConversionTaskResponse as Schemas_GetLicenseConversionTaskResponse,
  GetLicenseManagerReportGeneratorRequest as Schemas_GetLicenseManagerReportGeneratorRequest,
  GetLicenseManagerReportGeneratorResponse as Schemas_GetLicenseManagerReportGeneratorResponse,
  GetLicenseRequest as Schemas_GetLicenseRequest,
  GetLicenseResponse as Schemas_GetLicenseResponse,
  GetLicenseUsageRequest as Schemas_GetLicenseUsageRequest,
  GetLicenseUsageResponse as Schemas_GetLicenseUsageResponse,
  GetServiceSettingsRequest as Schemas_GetServiceSettingsRequest,
  GetServiceSettingsResponse as Schemas_GetServiceSettingsResponse,
  InvalidParameterValueException as Schemas_InvalidParameterValueException,
  InvalidResourceStateException as Schemas_InvalidResourceStateException,
  LicenseUsageException as Schemas_LicenseUsageException,
  ListAssetsForLicenseAssetGroupRequest as Schemas_ListAssetsForLicenseAssetGroupRequest,
  ListAssetsForLicenseAssetGroupResponse as Schemas_ListAssetsForLicenseAssetGroupResponse,
  ListAssociationsForLicenseConfigurationRequest as Schemas_ListAssociationsForLicenseConfigurationRequest,
  ListAssociationsForLicenseConfigurationResponse as Schemas_ListAssociationsForLicenseConfigurationResponse,
  ListDistributedGrantsRequest as Schemas_ListDistributedGrantsRequest,
  ListDistributedGrantsResponse as Schemas_ListDistributedGrantsResponse,
  ListFailuresForLicenseConfigurationOperationsRequest as Schemas_ListFailuresForLicenseConfigurationOperationsRequest,
  ListFailuresForLicenseConfigurationOperationsResponse as Schemas_ListFailuresForLicenseConfigurationOperationsResponse,
  ListLicenseAssetGroupsRequest as Schemas_ListLicenseAssetGroupsRequest,
  ListLicenseAssetGroupsResponse as Schemas_ListLicenseAssetGroupsResponse,
  ListLicenseAssetRulesetsRequest as Schemas_ListLicenseAssetRulesetsRequest,
  ListLicenseAssetRulesetsResponse as Schemas_ListLicenseAssetRulesetsResponse,
  ListLicenseConfigurationsForOrganizationRequest as Schemas_ListLicenseConfigurationsForOrganizationRequest,
  ListLicenseConfigurationsForOrganizationResponse as Schemas_ListLicenseConfigurationsForOrganizationResponse,
  ListLicenseConfigurationsRequest as Schemas_ListLicenseConfigurationsRequest,
  ListLicenseConfigurationsResponse as Schemas_ListLicenseConfigurationsResponse,
  ListLicenseConversionTasksRequest as Schemas_ListLicenseConversionTasksRequest,
  ListLicenseConversionTasksResponse as Schemas_ListLicenseConversionTasksResponse,
  ListLicenseManagerReportGeneratorsRequest as Schemas_ListLicenseManagerReportGeneratorsRequest,
  ListLicenseManagerReportGeneratorsResponse as Schemas_ListLicenseManagerReportGeneratorsResponse,
  ListLicenseSpecificationsForResourceRequest as Schemas_ListLicenseSpecificationsForResourceRequest,
  ListLicenseSpecificationsForResourceResponse as Schemas_ListLicenseSpecificationsForResourceResponse,
  ListLicensesRequest as Schemas_ListLicensesRequest,
  ListLicensesResponse as Schemas_ListLicensesResponse,
  ListLicenseVersionsRequest as Schemas_ListLicenseVersionsRequest,
  ListLicenseVersionsResponse as Schemas_ListLicenseVersionsResponse,
  ListReceivedGrantsForOrganizationRequest as Schemas_ListReceivedGrantsForOrganizationRequest,
  ListReceivedGrantsForOrganizationResponse as Schemas_ListReceivedGrantsForOrganizationResponse,
  ListReceivedGrantsRequest as Schemas_ListReceivedGrantsRequest,
  ListReceivedGrantsResponse as Schemas_ListReceivedGrantsResponse,
  ListReceivedLicensesForOrganizationRequest as Schemas_ListReceivedLicensesForOrganizationRequest,
  ListReceivedLicensesForOrganizationResponse as Schemas_ListReceivedLicensesForOrganizationResponse,
  ListReceivedLicensesRequest as Schemas_ListReceivedLicensesRequest,
  ListReceivedLicensesResponse as Schemas_ListReceivedLicensesResponse,
  ListResourceInventoryRequest as Schemas_ListResourceInventoryRequest,
  ListResourceInventoryResponse as Schemas_ListResourceInventoryResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTokensRequest as Schemas_ListTokensRequest,
  ListTokensResponse as Schemas_ListTokensResponse,
  ListUsageForLicenseConfigurationRequest as Schemas_ListUsageForLicenseConfigurationRequest,
  ListUsageForLicenseConfigurationResponse as Schemas_ListUsageForLicenseConfigurationResponse,
  NoEntitlementsAllowedException as Schemas_NoEntitlementsAllowedException,
  RateLimitExceededException as Schemas_RateLimitExceededException,
  RedirectException as Schemas_RedirectException,
  RejectGrantRequest as Schemas_RejectGrantRequest,
  RejectGrantResponse as Schemas_RejectGrantResponse,
  ResourceLimitExceededException as Schemas_ResourceLimitExceededException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServerInternalException as Schemas_ServerInternalException,
  TagResourceRequest as Schemas_TagResourceRequest,
  UnsupportedDigitalSignatureMethodException as Schemas_UnsupportedDigitalSignatureMethodException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateLicenseAssetGroupRequest as Schemas_UpdateLicenseAssetGroupRequest,
  UpdateLicenseAssetGroupResponse as Schemas_UpdateLicenseAssetGroupResponse,
  UpdateLicenseAssetRulesetRequest as Schemas_UpdateLicenseAssetRulesetRequest,
  UpdateLicenseAssetRulesetResponse as Schemas_UpdateLicenseAssetRulesetResponse,
  UpdateLicenseConfigurationRequest as Schemas_UpdateLicenseConfigurationRequest,
  UpdateLicenseManagerReportGeneratorRequest as Schemas_UpdateLicenseManagerReportGeneratorRequest,
  UpdateLicenseSpecificationsForResourceRequest as Schemas_UpdateLicenseSpecificationsForResourceRequest,
  UpdateServiceSettingsRequest as Schemas_UpdateServiceSettingsRequest,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_InvalidParameterValueException,
};

const licenseManagerErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  code: "ResourceLimitExceeded",
  retryable: null,
  schema: Schemas_ResourceLimitExceededException,
};

const licenseManagerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const licenseManagerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "ServiceAccessDenied",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const licenseManagerErrorAuthorizationException = {
  name: "AuthorizationException",
  code: "AuthorizationFailure",
  retryable: null,
  schema: Schemas_AuthorizationException,
};

const licenseManagerErrorRateLimitExceededException = {
  name: "RateLimitExceededException",
  code: "RateLimitExceeded",
  retryable: null,
  schema: Schemas_RateLimitExceededException,
};

const licenseManagerErrorServerInternalException = {
  name: "ServerInternalException",
  code: "InternalError",
  retryable: null,
  schema: Schemas_ServerInternalException,
};

const licenseManagerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "InvalidResource.NotFound",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const licenseManagerErrorConflictException = {
  name: "ConflictException",
  code: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const licenseManagerErrorRedirectException = {
  name: "RedirectException",
  retryable: null,
  schema: Schemas_RedirectException,
};

const licenseManagerErrorEntitlementNotAllowedException = {
  name: "EntitlementNotAllowedException",
  retryable: null,
  schema: Schemas_EntitlementNotAllowedException,
};

const licenseManagerErrorNoEntitlementsAllowedException = {
  name: "NoEntitlementsAllowedException",
  retryable: null,
  schema: Schemas_NoEntitlementsAllowedException,
};

const licenseManagerErrorUnsupportedDigitalSignatureMethodException = {
  name: "UnsupportedDigitalSignatureMethodException",
  retryable: null,
  schema: Schemas_UnsupportedDigitalSignatureMethodException,
};

const licenseManagerErrorFilterLimitExceededException = {
  name: "FilterLimitExceededException",
  code: "FilterLimitExceeded",
  retryable: null,
  schema: Schemas_FilterLimitExceededException,
};

const licenseManagerErrorFailedDependencyException = {
  name: "FailedDependencyException",
  code: "FailedDependency",
  retryable: null,
  schema: Schemas_FailedDependencyException,
};

const licenseManagerErrorInvalidResourceStateException = {
  name: "InvalidResourceStateException",
  code: "InvalidResourceState",
  retryable: null,
  schema: Schemas_InvalidResourceStateException,
};

const licenseManagerErrorLicenseUsageException = {
  name: "LicenseUsageException",
  code: "LicenseUsageFailure",
  retryable: null,
  schema: Schemas_LicenseUsageException,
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
      payload: Schemas_AcceptGrantRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AcceptGrantRequest,
    output: Schemas_AcceptGrantResponse,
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
      payload: Schemas_CheckInLicenseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CheckInLicenseRequest,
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
      payload: Schemas_CheckoutBorrowLicenseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CheckoutBorrowLicenseRequest,
    output: Schemas_CheckoutBorrowLicenseResponse,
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
      payload: Schemas_CheckoutLicenseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CheckoutLicenseRequest,
    output: Schemas_CheckoutLicenseResponse,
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
      payload: Schemas_CreateGrantRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateGrantRequest,
    output: Schemas_CreateGrantResponse,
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
      payload: Schemas_CreateGrantVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateGrantVersionRequest,
    output: Schemas_CreateGrantVersionResponse,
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
      payload: Schemas_CreateLicenseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLicenseRequest,
    output: Schemas_CreateLicenseResponse,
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
      payload: Schemas_CreateLicenseAssetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLicenseAssetGroupRequest,
    output: Schemas_CreateLicenseAssetGroupResponse,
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
      payload: Schemas_CreateLicenseAssetRulesetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLicenseAssetRulesetRequest,
    output: Schemas_CreateLicenseAssetRulesetResponse,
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
      payload: Schemas_CreateLicenseConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLicenseConfigurationRequest,
    output: Schemas_CreateLicenseConfigurationResponse,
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
      payload: Schemas_CreateLicenseConversionTaskForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLicenseConversionTaskForResourceRequest,
    output: Schemas_CreateLicenseConversionTaskForResourceResponse,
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
      payload: Schemas_CreateLicenseManagerReportGeneratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLicenseManagerReportGeneratorRequest,
    output: Schemas_CreateLicenseManagerReportGeneratorResponse,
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
      payload: Schemas_CreateLicenseVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLicenseVersionRequest,
    output: Schemas_CreateLicenseVersionResponse,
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
      payload: Schemas_CreateTokenRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateTokenRequest,
    output: Schemas_CreateTokenResponse,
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
      payload: Schemas_DeleteGrantRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteGrantRequest,
    output: Schemas_DeleteGrantResponse,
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
      payload: Schemas_DeleteLicenseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLicenseRequest,
    output: Schemas_DeleteLicenseResponse,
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
      payload: Schemas_DeleteLicenseAssetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLicenseAssetGroupRequest,
    output: Schemas_DeleteLicenseAssetGroupResponse,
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
      payload: Schemas_DeleteLicenseAssetRulesetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLicenseAssetRulesetRequest,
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
      payload: Schemas_DeleteLicenseConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLicenseConfigurationRequest,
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
      payload: Schemas_DeleteLicenseManagerReportGeneratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLicenseManagerReportGeneratorRequest,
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
      payload: Schemas_DeleteTokenRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteTokenRequest,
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
      payload: Schemas_ExtendLicenseConsumptionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ExtendLicenseConsumptionRequest,
    output: Schemas_ExtendLicenseConsumptionResponse,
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
      payload: Schemas_GetAccessTokenRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAccessTokenRequest,
    output: Schemas_GetAccessTokenResponse,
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
      payload: Schemas_GetGrantRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetGrantRequest,
    output: Schemas_GetGrantResponse,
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
      payload: Schemas_GetLicenseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLicenseRequest,
    output: Schemas_GetLicenseResponse,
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
      payload: Schemas_GetLicenseAssetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLicenseAssetGroupRequest,
    output: Schemas_GetLicenseAssetGroupResponse,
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
      payload: Schemas_GetLicenseAssetRulesetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLicenseAssetRulesetRequest,
    output: Schemas_GetLicenseAssetRulesetResponse,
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
      payload: Schemas_GetLicenseConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLicenseConfigurationRequest,
    output: Schemas_GetLicenseConfigurationResponse,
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
      payload: Schemas_GetLicenseConversionTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLicenseConversionTaskRequest,
    output: Schemas_GetLicenseConversionTaskResponse,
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
      payload: Schemas_GetLicenseManagerReportGeneratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLicenseManagerReportGeneratorRequest,
    output: Schemas_GetLicenseManagerReportGeneratorResponse,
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
      payload: Schemas_GetLicenseUsageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLicenseUsageRequest,
    output: Schemas_GetLicenseUsageResponse,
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
      payload: Schemas_GetServiceSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetServiceSettingsRequest,
    output: Schemas_GetServiceSettingsResponse,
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
      payload: Schemas_ListAssetsForLicenseAssetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAssetsForLicenseAssetGroupRequest,
    output: Schemas_ListAssetsForLicenseAssetGroupResponse,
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
      payload: Schemas_ListAssociationsForLicenseConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAssociationsForLicenseConfigurationRequest,
    output: Schemas_ListAssociationsForLicenseConfigurationResponse,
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
      payload: Schemas_ListDistributedGrantsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDistributedGrantsRequest,
    output: Schemas_ListDistributedGrantsResponse,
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
      payload:
        Schemas_ListFailuresForLicenseConfigurationOperationsRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_ListFailuresForLicenseConfigurationOperationsRequest,
    output: Schemas_ListFailuresForLicenseConfigurationOperationsResponse,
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
      payload: Schemas_ListLicenseAssetGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLicenseAssetGroupsRequest,
    output: Schemas_ListLicenseAssetGroupsResponse,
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
      payload: Schemas_ListLicenseAssetRulesetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLicenseAssetRulesetsRequest,
    output: Schemas_ListLicenseAssetRulesetsResponse,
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
      payload: Schemas_ListLicenseConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLicenseConfigurationsRequest,
    output: Schemas_ListLicenseConfigurationsResponse,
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
      payload: Schemas_ListLicenseConfigurationsForOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLicenseConfigurationsForOrganizationRequest,
    output: Schemas_ListLicenseConfigurationsForOrganizationResponse,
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
      payload: Schemas_ListLicenseConversionTasksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLicenseConversionTasksRequest,
    output: Schemas_ListLicenseConversionTasksResponse,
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
      payload: Schemas_ListLicenseManagerReportGeneratorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLicenseManagerReportGeneratorsRequest,
    output: Schemas_ListLicenseManagerReportGeneratorsResponse,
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
      payload: Schemas_ListLicenseSpecificationsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLicenseSpecificationsForResourceRequest,
    output: Schemas_ListLicenseSpecificationsForResourceResponse,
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
      payload: Schemas_ListLicenseVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLicenseVersionsRequest,
    output: Schemas_ListLicenseVersionsResponse,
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
      payload: Schemas_ListLicensesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLicensesRequest,
    output: Schemas_ListLicensesResponse,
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
      payload: Schemas_ListReceivedGrantsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListReceivedGrantsRequest,
    output: Schemas_ListReceivedGrantsResponse,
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
      payload: Schemas_ListReceivedGrantsForOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListReceivedGrantsForOrganizationRequest,
    output: Schemas_ListReceivedGrantsForOrganizationResponse,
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
      payload: Schemas_ListReceivedLicensesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListReceivedLicensesRequest,
    output: Schemas_ListReceivedLicensesResponse,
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
      payload: Schemas_ListReceivedLicensesForOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListReceivedLicensesForOrganizationRequest,
    output: Schemas_ListReceivedLicensesForOrganizationResponse,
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
      payload: Schemas_ListResourceInventoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListResourceInventoryRequest,
    output: Schemas_ListResourceInventoryResponse,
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
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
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
      payload: Schemas_ListTokensRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTokensRequest,
    output: Schemas_ListTokensResponse,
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
      payload: Schemas_ListUsageForLicenseConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListUsageForLicenseConfigurationRequest,
    output: Schemas_ListUsageForLicenseConfigurationResponse,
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
      payload: Schemas_RejectGrantRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RejectGrantRequest,
    output: Schemas_RejectGrantResponse,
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
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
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
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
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
      payload: Schemas_UpdateLicenseAssetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateLicenseAssetGroupRequest,
    output: Schemas_UpdateLicenseAssetGroupResponse,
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
      payload: Schemas_UpdateLicenseAssetRulesetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateLicenseAssetRulesetRequest,
    output: Schemas_UpdateLicenseAssetRulesetResponse,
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
      payload: Schemas_UpdateLicenseConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateLicenseConfigurationRequest,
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
      payload: Schemas_UpdateLicenseManagerReportGeneratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateLicenseManagerReportGeneratorRequest,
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
      payload: Schemas_UpdateLicenseSpecificationsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateLicenseSpecificationsForResourceRequest,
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
      payload: Schemas_UpdateServiceSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateServiceSettingsRequest,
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
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(acceptGrantOperation()),
  );

/** Checks in the specified license. Check in a license when it is no longer in use. Success means AWS accepted the request. */
export const makeCheckInLicense = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(checkInLicenseOperation()),
  );

/** Checks out the specified license for offline use. */
export const makeCheckoutBorrowLicense = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(checkoutBorrowLicenseOperation()),
  );

/** Checks out the specified license. */
export const makeCheckoutLicense = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(checkoutLicenseOperation()),
  );

/** Creates a grant for the specified license. A grant shares the use of license entitlements with a specific Amazon Web Services account, an organization, or an organizational unit (OU). For more information, see Granted licenses in License Manager in the License Manager User Guide. */
export const makeCreateGrant = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(createGrantOperation()),
  );

/** Creates a new version of the specified grant. For more information, see Granted licenses in License Manager in the License Manager User Guide. */
export const makeCreateGrantVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(createGrantVersionOperation()),
  );

/** Creates a license. */
export const makeCreateLicense = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(createLicenseOperation()),
  );

/** Creates a license asset group. */
export const makeCreateLicenseAssetGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      createLicenseAssetGroupOperation(),
    ),
  );

/** Creates a license asset ruleset. */
export const makeCreateLicenseAssetRuleset = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      createLicenseAssetRulesetOperation(),
    ),
  );

/** Creates a license configuration. */
export const makeCreateLicenseConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      createLicenseConfigurationOperation(),
    ),
  );

/** Creates a new license conversion task. */
export const makeCreateLicenseConversionTaskForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      createLicenseConversionTaskForResourceOperation(),
    ),
  );

/** Creates a report generator. */
export const makeCreateLicenseManagerReportGenerator = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      createLicenseManagerReportGeneratorOperation(),
    ),
  );

/** Creates a new version of the specified license. */
export const makeCreateLicenseVersion = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(createLicenseVersionOperation()),
  );

/** Creates a long-lived token. */
export const makeCreateToken = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(createTokenOperation()),
  );

/** Deletes the specified grant. */
export const makeDeleteGrant = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(deleteGrantOperation()),
  );

/** Deletes the specified license. */
export const makeDeleteLicense = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(deleteLicenseOperation()),
  );

/** Deletes a license asset group. */
export const makeDeleteLicenseAssetGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      deleteLicenseAssetGroupOperation(),
    ),
  );

/** Deletes a license asset ruleset. Success means AWS accepted the request. */
export const makeDeleteLicenseAssetRuleset = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      deleteLicenseAssetRulesetOperation(),
    ),
  );

/** Deletes the specified license configuration. Success means AWS accepted the request. */
export const makeDeleteLicenseConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      deleteLicenseConfigurationOperation(),
    ),
  );

/** Deletes the specified report generator. Success means AWS accepted the request. */
export const makeDeleteLicenseManagerReportGenerator = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      deleteLicenseManagerReportGeneratorOperation(),
    ),
  );

/** Deletes the specified token. Must be called in the license home Region. Success means AWS accepted the request. */
export const makeDeleteToken = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(deleteTokenOperation()),
  );

/** Extends the expiration date for license consumption. */
export const makeExtendLicenseConsumption = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      extendLicenseConsumptionOperation(),
    ),
  );

/** Gets a temporary access token to use with AssumeRoleWithWebIdentity. Access tokens are valid for one hour. */
export const makeGetAccessToken = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getAccessTokenOperation()),
  );

/** Gets detailed information about the specified grant. */
export const makeGetGrant = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getGrantOperation()),
  );

/** Gets detailed information about the specified license. */
export const makeGetLicense = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getLicenseOperation()),
  );

/** Gets a license asset group. */
export const makeGetLicenseAssetGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getLicenseAssetGroupOperation()),
  );

/** Gets a license asset ruleset. */
export const makeGetLicenseAssetRuleset = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getLicenseAssetRulesetOperation()),
  );

/** Gets detailed information about the specified license configuration. */
export const makeGetLicenseConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      getLicenseConfigurationOperation(),
    ),
  );

/** Gets information about the specified license type conversion task. */
export const makeGetLicenseConversionTask = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      getLicenseConversionTaskOperation(),
    ),
  );

/** Gets information about the specified report generator. */
export const makeGetLicenseManagerReportGenerator = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      getLicenseManagerReportGeneratorOperation(),
    ),
  );

/** Gets detailed information about the usage of the specified license. */
export const makeGetLicenseUsage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getLicenseUsageOperation()),
  );

/** Gets the License Manager settings for the current Region. */
export const makeGetServiceSettings = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(getServiceSettingsOperation()),
  );

/** Lists assets for a license asset group. */
export const makeListAssetsForLicenseAssetGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listAssetsForLicenseAssetGroupOperation(),
    ),
  );

/** Lists the resource associations for the specified license configuration. */
export const makeListAssociationsForLicenseConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listAssociationsForLicenseConfigurationOperation(),
    ),
  );

/** Lists the grants distributed for the specified license. */
export const makeListDistributedGrants = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listDistributedGrantsOperation()),
  );

/** Lists the license configuration operations that failed. */
export const makeListFailuresForLicenseConfigurationOperations = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listFailuresForLicenseConfigurationOperationsOperation(),
    ),
  );

/** Lists license asset groups. */
export const makeListLicenseAssetGroups = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listLicenseAssetGroupsOperation()),
  );

/** Lists license asset rulesets. */
export const makeListLicenseAssetRulesets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseAssetRulesetsOperation(),
    ),
  );

/** Lists the license configurations for your account. */
export const makeListLicenseConfigurations = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseConfigurationsOperation(),
    ),
  );

/** Lists license configurations for an organization. */
export const makeListLicenseConfigurationsForOrganization = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseConfigurationsForOrganizationOperation(),
    ),
  );

/** Lists the license type conversion tasks for your account. */
export const makeListLicenseConversionTasks = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseConversionTasksOperation(),
    ),
  );

/** Lists the report generators for your account. */
export const makeListLicenseManagerReportGenerators = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseManagerReportGeneratorsOperation(),
    ),
  );

/** Describes the license configurations for the specified resource. */
export const makeListLicenseSpecificationsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listLicenseSpecificationsForResourceOperation(),
    ),
  );

/** Lists all versions of the specified license. */
export const makeListLicenseVersions = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listLicenseVersionsOperation()),
  );

/** Lists the licenses for your account. */
export const makeListLicenses = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listLicensesOperation()),
  );

/** Lists grants that are received. Received grants are grants created while specifying the recipient as this Amazon Web Services account, your organization, or an organizational unit (OU) to which this member account belongs. */
export const makeListReceivedGrants = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listReceivedGrantsOperation()),
  );

/** Lists the grants received for all accounts in the organization. */
export const makeListReceivedGrantsForOrganization = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listReceivedGrantsForOrganizationOperation(),
    ),
  );

/** Lists received licenses. */
export const makeListReceivedLicenses = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listReceivedLicensesOperation()),
  );

/** Lists the licenses received for all accounts in the organization. */
export const makeListReceivedLicensesForOrganization = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listReceivedLicensesForOrganizationOperation(),
    ),
  );

/** Lists resources managed using Systems Manager inventory. */
export const makeListResourceInventory = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listResourceInventoryOperation()),
  );

/** Lists the tags for the specified resource. For more information about tagging support in License Manager, see the TagResource operation. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listTagsForResourceOperation()),
  );

/** Lists your tokens. */
export const makeListTokens = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(listTokensOperation()),
  );

/** Lists all license usage records for a license configuration, displaying license consumption details by resource at a selected point in time. Use this action to audit the current license consumption for any license inventory and configuration. */
export const makeListUsageForLicenseConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      listUsageForLicenseConfigurationOperation(),
    ),
  );

/** Rejects the specified grant. */
export const makeRejectGrant = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(rejectGrantOperation()),
  );

/** Adds the specified tags to the specified resource. The following resources support tagging in License Manager: Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(untagResourceOperation()),
  );

/** Updates a license asset group. */
export const makeUpdateLicenseAssetGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      updateLicenseAssetGroupOperation(),
    ),
  );

/** Updates a license asset ruleset. */
export const makeUpdateLicenseAssetRuleset = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      updateLicenseAssetRulesetOperation(),
    ),
  );

/** Modifies the attributes of an existing license configuration. Success means AWS accepted the request. */
export const makeUpdateLicenseConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      updateLicenseConfigurationOperation(),
    ),
  );

/** Updates a report generator. Success means AWS accepted the request. */
export const makeUpdateLicenseManagerReportGenerator = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      updateLicenseManagerReportGeneratorOperation(),
    ),
  );

/** Adds or removes the specified license configurations for the specified Amazon Web Services resource. Success means AWS accepted the request. */
export const makeUpdateLicenseSpecificationsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(
      updateLicenseSpecificationsForResourceOperation(),
    ),
  );

/** Updates License Manager settings for the current Region. Success means AWS accepted the request. */
export const makeUpdateServiceSettings = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(licenseManagerService)(updateServiceSettingsOperation()),
  );

/** The makeLicenseManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLicenseManagerClient = /* @__PURE__ */ FxEffect_map(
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
