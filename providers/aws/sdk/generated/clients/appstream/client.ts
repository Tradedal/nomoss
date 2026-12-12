import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateAppBlockBuilderAppBlockRequest as Schemas_AssociateAppBlockBuilderAppBlockRequest,
  AssociateAppBlockBuilderAppBlockResult as Schemas_AssociateAppBlockBuilderAppBlockResult,
  AssociateApplicationFleetRequest as Schemas_AssociateApplicationFleetRequest,
  AssociateApplicationFleetResult as Schemas_AssociateApplicationFleetResult,
  AssociateApplicationToEntitlementRequest as Schemas_AssociateApplicationToEntitlementRequest,
  AssociateFleetRequest as Schemas_AssociateFleetRequest,
  AssociateSoftwareToImageBuilderRequest as Schemas_AssociateSoftwareToImageBuilderRequest,
  BatchAssociateUserStackRequest as Schemas_BatchAssociateUserStackRequest,
  BatchAssociateUserStackResult as Schemas_BatchAssociateUserStackResult,
  BatchDisassociateUserStackRequest as Schemas_BatchDisassociateUserStackRequest,
  BatchDisassociateUserStackResult as Schemas_BatchDisassociateUserStackResult,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  CopyImageRequest as Schemas_CopyImageRequest,
  CopyImageResponse as Schemas_CopyImageResponse,
  CreateAppBlockBuilderRequest as Schemas_CreateAppBlockBuilderRequest,
  CreateAppBlockBuilderResult as Schemas_CreateAppBlockBuilderResult,
  CreateAppBlockBuilderStreamingURLRequest as Schemas_CreateAppBlockBuilderStreamingURLRequest,
  CreateAppBlockBuilderStreamingURLResult as Schemas_CreateAppBlockBuilderStreamingURLResult,
  CreateAppBlockRequest as Schemas_CreateAppBlockRequest,
  CreateAppBlockResult as Schemas_CreateAppBlockResult,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResult as Schemas_CreateApplicationResult,
  CreateDirectoryConfigRequest as Schemas_CreateDirectoryConfigRequest,
  CreateDirectoryConfigResult as Schemas_CreateDirectoryConfigResult,
  CreateEntitlementRequest as Schemas_CreateEntitlementRequest,
  CreateEntitlementResult as Schemas_CreateEntitlementResult,
  CreateExportImageTaskRequest as Schemas_CreateExportImageTaskRequest,
  CreateExportImageTaskResult as Schemas_CreateExportImageTaskResult,
  CreateFleetRequest as Schemas_CreateFleetRequest,
  CreateFleetResult as Schemas_CreateFleetResult,
  CreateImageBuilderRequest as Schemas_CreateImageBuilderRequest,
  CreateImageBuilderResult as Schemas_CreateImageBuilderResult,
  CreateImageBuilderStreamingURLRequest as Schemas_CreateImageBuilderStreamingURLRequest,
  CreateImageBuilderStreamingURLResult as Schemas_CreateImageBuilderStreamingURLResult,
  CreateImportedImageRequest as Schemas_CreateImportedImageRequest,
  CreateImportedImageResult as Schemas_CreateImportedImageResult,
  CreateStackRequest as Schemas_CreateStackRequest,
  CreateStackResult as Schemas_CreateStackResult,
  CreateStreamingURLRequest as Schemas_CreateStreamingURLRequest,
  CreateStreamingURLResult as Schemas_CreateStreamingURLResult,
  CreateThemeForStackRequest as Schemas_CreateThemeForStackRequest,
  CreateThemeForStackResult as Schemas_CreateThemeForStackResult,
  CreateUpdatedImageRequest as Schemas_CreateUpdatedImageRequest,
  CreateUpdatedImageResult as Schemas_CreateUpdatedImageResult,
  CreateUsageReportSubscriptionRequest as Schemas_CreateUsageReportSubscriptionRequest,
  CreateUsageReportSubscriptionResult as Schemas_CreateUsageReportSubscriptionResult,
  CreateUserRequest as Schemas_CreateUserRequest,
  DeleteAppBlockBuilderRequest as Schemas_DeleteAppBlockBuilderRequest,
  DeleteAppBlockRequest as Schemas_DeleteAppBlockRequest,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteDirectoryConfigRequest as Schemas_DeleteDirectoryConfigRequest,
  DeleteEntitlementRequest as Schemas_DeleteEntitlementRequest,
  DeleteFleetRequest as Schemas_DeleteFleetRequest,
  DeleteImageBuilderRequest as Schemas_DeleteImageBuilderRequest,
  DeleteImageBuilderResult as Schemas_DeleteImageBuilderResult,
  DeleteImagePermissionsRequest as Schemas_DeleteImagePermissionsRequest,
  DeleteImageRequest as Schemas_DeleteImageRequest,
  DeleteImageResult as Schemas_DeleteImageResult,
  DeleteStackRequest as Schemas_DeleteStackRequest,
  DeleteThemeForStackRequest as Schemas_DeleteThemeForStackRequest,
  DeleteUsageReportSubscriptionRequest as Schemas_DeleteUsageReportSubscriptionRequest,
  DeleteUserRequest as Schemas_DeleteUserRequest,
  DescribeAppBlockBuilderAppBlockAssociationsRequest as Schemas_DescribeAppBlockBuilderAppBlockAssociationsRequest,
  DescribeAppBlockBuilderAppBlockAssociationsResult as Schemas_DescribeAppBlockBuilderAppBlockAssociationsResult,
  DescribeAppBlockBuildersRequest as Schemas_DescribeAppBlockBuildersRequest,
  DescribeAppBlockBuildersResult as Schemas_DescribeAppBlockBuildersResult,
  DescribeAppBlocksRequest as Schemas_DescribeAppBlocksRequest,
  DescribeAppBlocksResult as Schemas_DescribeAppBlocksResult,
  DescribeAppLicenseUsageRequest as Schemas_DescribeAppLicenseUsageRequest,
  DescribeAppLicenseUsageResult as Schemas_DescribeAppLicenseUsageResult,
  DescribeApplicationFleetAssociationsRequest as Schemas_DescribeApplicationFleetAssociationsRequest,
  DescribeApplicationFleetAssociationsResult as Schemas_DescribeApplicationFleetAssociationsResult,
  DescribeApplicationsRequest as Schemas_DescribeApplicationsRequest,
  DescribeApplicationsResult as Schemas_DescribeApplicationsResult,
  DescribeDirectoryConfigsRequest as Schemas_DescribeDirectoryConfigsRequest,
  DescribeDirectoryConfigsResult as Schemas_DescribeDirectoryConfigsResult,
  DescribeEntitlementsRequest as Schemas_DescribeEntitlementsRequest,
  DescribeEntitlementsResult as Schemas_DescribeEntitlementsResult,
  DescribeFleetsRequest as Schemas_DescribeFleetsRequest,
  DescribeFleetsResult as Schemas_DescribeFleetsResult,
  DescribeImageBuildersRequest as Schemas_DescribeImageBuildersRequest,
  DescribeImageBuildersResult as Schemas_DescribeImageBuildersResult,
  DescribeImagePermissionsRequest as Schemas_DescribeImagePermissionsRequest,
  DescribeImagePermissionsResult as Schemas_DescribeImagePermissionsResult,
  DescribeImagesRequest as Schemas_DescribeImagesRequest,
  DescribeImagesResult as Schemas_DescribeImagesResult,
  DescribeSessionsRequest as Schemas_DescribeSessionsRequest,
  DescribeSessionsResult as Schemas_DescribeSessionsResult,
  DescribeSoftwareAssociationsRequest as Schemas_DescribeSoftwareAssociationsRequest,
  DescribeSoftwareAssociationsResult as Schemas_DescribeSoftwareAssociationsResult,
  DescribeStacksRequest as Schemas_DescribeStacksRequest,
  DescribeStacksResult as Schemas_DescribeStacksResult,
  DescribeThemeForStackRequest as Schemas_DescribeThemeForStackRequest,
  DescribeThemeForStackResult as Schemas_DescribeThemeForStackResult,
  DescribeUsageReportSubscriptionsRequest as Schemas_DescribeUsageReportSubscriptionsRequest,
  DescribeUsageReportSubscriptionsResult as Schemas_DescribeUsageReportSubscriptionsResult,
  DescribeUserStackAssociationsRequest as Schemas_DescribeUserStackAssociationsRequest,
  DescribeUserStackAssociationsResult as Schemas_DescribeUserStackAssociationsResult,
  DescribeUsersRequest as Schemas_DescribeUsersRequest,
  DescribeUsersResult as Schemas_DescribeUsersResult,
  DisableUserRequest as Schemas_DisableUserRequest,
  DisassociateAppBlockBuilderAppBlockRequest as Schemas_DisassociateAppBlockBuilderAppBlockRequest,
  DisassociateApplicationFleetRequest as Schemas_DisassociateApplicationFleetRequest,
  DisassociateApplicationFromEntitlementRequest as Schemas_DisassociateApplicationFromEntitlementRequest,
  DisassociateFleetRequest as Schemas_DisassociateFleetRequest,
  DisassociateSoftwareFromImageBuilderRequest as Schemas_DisassociateSoftwareFromImageBuilderRequest,
  DrainSessionInstanceRequest as Schemas_DrainSessionInstanceRequest,
  DryRunOperationException as Schemas_DryRunOperationException,
  EnableUserRequest as Schemas_EnableUserRequest,
  EntitlementAlreadyExistsException as Schemas_EntitlementAlreadyExistsException,
  EntitlementNotFoundException as Schemas_EntitlementNotFoundException,
  ExpireSessionRequest as Schemas_ExpireSessionRequest,
  GetExportImageTaskRequest as Schemas_GetExportImageTaskRequest,
  GetExportImageTaskResult as Schemas_GetExportImageTaskResult,
  IncompatibleImageException as Schemas_IncompatibleImageException,
  InvalidAccountStatusException as Schemas_InvalidAccountStatusException,
  InvalidParameterCombinationException as Schemas_InvalidParameterCombinationException,
  InvalidRoleException as Schemas_InvalidRoleException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAssociatedFleetsRequest as Schemas_ListAssociatedFleetsRequest,
  ListAssociatedFleetsResult as Schemas_ListAssociatedFleetsResult,
  ListAssociatedStacksRequest as Schemas_ListAssociatedStacksRequest,
  ListAssociatedStacksResult as Schemas_ListAssociatedStacksResult,
  ListEntitledApplicationsRequest as Schemas_ListEntitledApplicationsRequest,
  ListEntitledApplicationsResult as Schemas_ListEntitledApplicationsResult,
  ListExportImageTasksRequest as Schemas_ListExportImageTasksRequest,
  ListExportImageTasksResult as Schemas_ListExportImageTasksResult,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  OperationNotPermittedException as Schemas_OperationNotPermittedException,
  RequestLimitExceededException as Schemas_RequestLimitExceededException,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotAvailableException as Schemas_ResourceNotAvailableException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartAppBlockBuilderRequest as Schemas_StartAppBlockBuilderRequest,
  StartAppBlockBuilderResult as Schemas_StartAppBlockBuilderResult,
  StartFleetRequest as Schemas_StartFleetRequest,
  StartImageBuilderRequest as Schemas_StartImageBuilderRequest,
  StartImageBuilderResult as Schemas_StartImageBuilderResult,
  StartSoftwareDeploymentToImageBuilderRequest as Schemas_StartSoftwareDeploymentToImageBuilderRequest,
  StopAppBlockBuilderRequest as Schemas_StopAppBlockBuilderRequest,
  StopAppBlockBuilderResult as Schemas_StopAppBlockBuilderResult,
  StopFleetRequest as Schemas_StopFleetRequest,
  StopImageBuilderRequest as Schemas_StopImageBuilderRequest,
  StopImageBuilderResult as Schemas_StopImageBuilderResult,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAppBlockBuilderRequest as Schemas_UpdateAppBlockBuilderRequest,
  UpdateAppBlockBuilderResult as Schemas_UpdateAppBlockBuilderResult,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateApplicationResult as Schemas_UpdateApplicationResult,
  UpdateDirectoryConfigRequest as Schemas_UpdateDirectoryConfigRequest,
  UpdateDirectoryConfigResult as Schemas_UpdateDirectoryConfigResult,
  UpdateEntitlementRequest as Schemas_UpdateEntitlementRequest,
  UpdateEntitlementResult as Schemas_UpdateEntitlementResult,
  UpdateFleetRequest as Schemas_UpdateFleetRequest,
  UpdateFleetResult as Schemas_UpdateFleetResult,
  UpdateImagePermissionsRequest as Schemas_UpdateImagePermissionsRequest,
  UpdateStackRequest as Schemas_UpdateStackRequest,
  UpdateStackResult as Schemas_UpdateStackResult,
  UpdateThemeForStackRequest as Schemas_UpdateThemeForStackRequest,
  UpdateThemeForStackResult as Schemas_UpdateThemeForStackResult,
} from "./schemas.js";

export const appStreamService: AwsServiceDefinition = {
  service: "com.amazonaws.appstream#PhotonAdminProxyService",
  version: "2016-12-01",
  protocol: "awsJson1_1",
  signingName: "appstream",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appstream2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appstream2.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appstream2.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appstream2.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appstream2.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appstream2.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appstream2-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appstream2-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appstream2-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appstream2-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appstream2-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appstream2-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appstream2.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appstream2.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appstream2.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appstream2.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appstream2.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appstream2.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appstream2-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appstream2-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appstream2-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appstream2-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appstream2-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appstream2-fips.{region}.api.amazonwebservices.eu",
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

const appStreamErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const appStreamErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  retryable: null,
  schema: Schemas_InvalidParameterCombinationException,
};

const appStreamErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const appStreamErrorOperationNotPermittedException = {
  name: "OperationNotPermittedException",
  retryable: null,
  schema: Schemas_OperationNotPermittedException,
};

const appStreamErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const appStreamErrorEntitlementNotFoundException = {
  name: "EntitlementNotFoundException",
  retryable: null,
  schema: Schemas_EntitlementNotFoundException,
};

const appStreamErrorIncompatibleImageException = {
  name: "IncompatibleImageException",
  retryable: null,
  schema: Schemas_IncompatibleImageException,
};

const appStreamErrorInvalidAccountStatusException = {
  name: "InvalidAccountStatusException",
  retryable: null,
  schema: Schemas_InvalidAccountStatusException,
};

const appStreamErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const appStreamErrorResourceNotAvailableException = {
  name: "ResourceNotAvailableException",
  retryable: null,
  schema: Schemas_ResourceNotAvailableException,
};

const appStreamErrorInvalidRoleException = {
  name: "InvalidRoleException",
  retryable: null,
  schema: Schemas_InvalidRoleException,
};

const appStreamErrorRequestLimitExceededException = {
  name: "RequestLimitExceededException",
  retryable: null,
  schema: Schemas_RequestLimitExceededException,
};

const appStreamErrorEntitlementAlreadyExistsException = {
  name: "EntitlementAlreadyExistsException",
  retryable: null,
  schema: Schemas_EntitlementAlreadyExistsException,
};

const appStreamErrorDryRunOperationException = {
  name: "DryRunOperationException",
  retryable: null,
  schema: Schemas_DryRunOperationException,
};

const appStreamErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const associateAppBlockBuilderAppBlockOperation = () =>
  ({
    name: "AssociateAppBlockBuilderAppBlock",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PhotonAdminProxyService.AssociateAppBlockBuilderAppBlock",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateAppBlockBuilderAppBlockRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateAppBlockBuilderAppBlockRequest,
    output: Schemas_AssociateAppBlockBuilderAppBlockResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const associateApplicationFleetOperation = () =>
  ({
    name: "AssociateApplicationFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.AssociateApplicationFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateApplicationFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateApplicationFleetRequest,
    output: Schemas_AssociateApplicationFleetResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const associateApplicationToEntitlementOperation = () =>
  ({
    name: "AssociateApplicationToEntitlement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PhotonAdminProxyService.AssociateApplicationToEntitlement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateApplicationToEntitlementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateApplicationToEntitlementRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorEntitlementNotFoundException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const associateFleetOperation = () =>
  ({
    name: "AssociateFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.AssociateFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateFleetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const associateSoftwareToImageBuilderOperation = () =>
  ({
    name: "AssociateSoftwareToImageBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.AssociateSoftwareToImageBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateSoftwareToImageBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateSoftwareToImageBuilderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const batchAssociateUserStackOperation = () =>
  ({
    name: "BatchAssociateUserStack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.BatchAssociateUserStack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchAssociateUserStackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchAssociateUserStackRequest,
    output: Schemas_BatchAssociateUserStackResult,
    errors: [
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
    ],
  }) as const;

const batchDisassociateUserStackOperation = () =>
  ({
    name: "BatchDisassociateUserStack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.BatchDisassociateUserStack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDisassociateUserStackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDisassociateUserStackRequest,
    output: Schemas_BatchDisassociateUserStackResult,
    errors: [
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
    ],
  }) as const;

const copyImageOperation = () =>
  ({
    name: "CopyImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CopyImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CopyImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CopyImageRequest,
    output: Schemas_CopyImageResponse,
    errors: [
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorLimitExceededException,
      appStreamErrorResourceAlreadyExistsException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createAppBlockOperation = () =>
  ({
    name: "CreateAppBlock",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateAppBlock",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAppBlockRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAppBlockRequest,
    output: Schemas_CreateAppBlockResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceAlreadyExistsException,
    ],
  }) as const;

const createAppBlockBuilderOperation = () =>
  ({
    name: "CreateAppBlockBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateAppBlockBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAppBlockBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAppBlockBuilderRequest,
    output: Schemas_CreateAppBlockBuilderResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
      appStreamErrorResourceAlreadyExistsException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createAppBlockBuilderStreamingURLOperation = () =>
  ({
    name: "CreateAppBlockBuilderStreamingURL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PhotonAdminProxyService.CreateAppBlockBuilderStreamingURL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAppBlockBuilderStreamingURLRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAppBlockBuilderStreamingURLRequest,
    output: Schemas_CreateAppBlockBuilderStreamingURLResult,
    errors: [
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceAlreadyExistsException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createDirectoryConfigOperation = () =>
  ({
    name: "CreateDirectoryConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateDirectoryConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDirectoryConfigRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDirectoryConfigRequest,
    output: Schemas_CreateDirectoryConfigResult,
    errors: [
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceAlreadyExistsException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createEntitlementOperation = () =>
  ({
    name: "CreateEntitlement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateEntitlement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateEntitlementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEntitlementRequest,
    output: Schemas_CreateEntitlementResult,
    errors: [
      appStreamErrorEntitlementAlreadyExistsException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createExportImageTaskOperation = () =>
  ({
    name: "CreateExportImageTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateExportImageTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateExportImageTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateExportImageTaskRequest,
    output: Schemas_CreateExportImageTaskResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createFleetOperation = () =>
  ({
    name: "CreateFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateFleetRequest,
    output: Schemas_CreateFleetResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
      appStreamErrorResourceAlreadyExistsException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createImageBuilderOperation = () =>
  ({
    name: "CreateImageBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateImageBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateImageBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateImageBuilderRequest,
    output: Schemas_CreateImageBuilderResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
      appStreamErrorResourceAlreadyExistsException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createImageBuilderStreamingURLOperation = () =>
  ({
    name: "CreateImageBuilderStreamingURL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateImageBuilderStreamingURL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateImageBuilderStreamingURLRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateImageBuilderStreamingURLRequest,
    output: Schemas_CreateImageBuilderStreamingURLResult,
    errors: [
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createImportedImageOperation = () =>
  ({
    name: "CreateImportedImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateImportedImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateImportedImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateImportedImageRequest,
    output: Schemas_CreateImportedImageResult,
    errors: [
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceAlreadyExistsException,
      appStreamErrorResourceNotFoundException,
      appStreamErrorDryRunOperationException,
    ],
  }) as const;

const createStackOperation = () =>
  ({
    name: "CreateStack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateStack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateStackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateStackRequest,
    output: Schemas_CreateStackResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceAlreadyExistsException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createStreamingURLOperation = () =>
  ({
    name: "CreateStreamingURL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateStreamingURL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateStreamingURLRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateStreamingURLRequest,
    output: Schemas_CreateStreamingURLResult,
    errors: [
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createThemeForStackOperation = () =>
  ({
    name: "CreateThemeForStack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateThemeForStack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateThemeForStackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateThemeForStackRequest,
    output: Schemas_CreateThemeForStackResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceAlreadyExistsException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createUpdatedImageOperation = () =>
  ({
    name: "CreateUpdatedImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateUpdatedImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateUpdatedImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateUpdatedImageRequest,
    output: Schemas_CreateUpdatedImageResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceAlreadyExistsException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const createUsageReportSubscriptionOperation = () =>
  ({
    name: "CreateUsageReportSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateUsageReportSubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateUsageReportSubscriptionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateUsageReportSubscriptionRequest,
    output: Schemas_CreateUsageReportSubscriptionResult,
    errors: [
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.CreateUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateUserRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceAlreadyExistsException,
    ],
  }) as const;

const deleteAppBlockOperation = () =>
  ({
    name: "DeleteAppBlock",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteAppBlock",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAppBlockRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAppBlockRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteAppBlockBuilderOperation = () =>
  ({
    name: "DeleteAppBlockBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteAppBlockBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAppBlockBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAppBlockBuilderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteDirectoryConfigOperation = () =>
  ({
    name: "DeleteDirectoryConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteDirectoryConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDirectoryConfigRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDirectoryConfigRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteEntitlementOperation = () =>
  ({
    name: "DeleteEntitlement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteEntitlement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEntitlementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEntitlementRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorEntitlementNotFoundException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteFleetOperation = () =>
  ({
    name: "DeleteFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteFleetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteImageOperation = () =>
  ({
    name: "DeleteImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteImageRequest,
    output: Schemas_DeleteImageResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteImageBuilderOperation = () =>
  ({
    name: "DeleteImageBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteImageBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteImageBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteImageBuilderRequest,
    output: Schemas_DeleteImageBuilderResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteImagePermissionsOperation = () =>
  ({
    name: "DeleteImagePermissions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteImagePermissions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteImagePermissionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteImagePermissionsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteStackOperation = () =>
  ({
    name: "DeleteStack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteStack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteStackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteStackRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteThemeForStackOperation = () =>
  ({
    name: "DeleteThemeForStack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteThemeForStack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteThemeForStackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteThemeForStackRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteUsageReportSubscriptionOperation = () =>
  ({
    name: "DeleteUsageReportSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteUsageReportSubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteUsageReportSubscriptionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteUsageReportSubscriptionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DeleteUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteUserRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [appStreamErrorResourceNotFoundException],
  }) as const;

const describeAppBlockBuilderAppBlockAssociationsOperation = () =>
  ({
    name: "DescribeAppBlockBuilderAppBlockAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PhotonAdminProxyService.DescribeAppBlockBuilderAppBlockAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeAppBlockBuilderAppBlockAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAppBlockBuilderAppBlockAssociationsRequest,
    output: Schemas_DescribeAppBlockBuilderAppBlockAssociationsResult,
    errors: [
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
    ],
  }) as const;

const describeAppBlockBuildersOperation = () =>
  ({
    name: "DescribeAppBlockBuilders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeAppBlockBuilders",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeAppBlockBuildersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAppBlockBuildersRequest,
    output: Schemas_DescribeAppBlockBuildersResult,
    errors: [
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const describeAppBlocksOperation = () =>
  ({
    name: "DescribeAppBlocks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeAppBlocks",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAppBlocksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAppBlocksRequest,
    output: Schemas_DescribeAppBlocksResult,
    errors: [
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const describeAppLicenseUsageOperation = () =>
  ({
    name: "DescribeAppLicenseUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeAppLicenseUsage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAppLicenseUsageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAppLicenseUsageRequest,
    output: Schemas_DescribeAppLicenseUsageResult,
    errors: [
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const describeApplicationFleetAssociationsOperation = () =>
  ({
    name: "DescribeApplicationFleetAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PhotonAdminProxyService.DescribeApplicationFleetAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeApplicationFleetAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApplicationFleetAssociationsRequest,
    output: Schemas_DescribeApplicationFleetAssociationsResult,
    errors: [
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
    ],
  }) as const;

const describeApplicationsOperation = () =>
  ({
    name: "DescribeApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeApplications",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeApplicationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApplicationsRequest,
    output: Schemas_DescribeApplicationsResult,
    errors: [
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const describeDirectoryConfigsOperation = () =>
  ({
    name: "DescribeDirectoryConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeDirectoryConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDirectoryConfigsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDirectoryConfigsRequest,
    output: Schemas_DescribeDirectoryConfigsResult,
    errors: [appStreamErrorResourceNotFoundException],
  }) as const;

const describeEntitlementsOperation = () =>
  ({
    name: "DescribeEntitlements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeEntitlements",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEntitlementsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEntitlementsRequest,
    output: Schemas_DescribeEntitlementsResult,
    errors: [
      appStreamErrorEntitlementNotFoundException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const describeFleetsOperation = () =>
  ({
    name: "DescribeFleets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeFleets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFleetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetsRequest,
    output: Schemas_DescribeFleetsResult,
    errors: [appStreamErrorResourceNotFoundException],
  }) as const;

const describeImageBuildersOperation = () =>
  ({
    name: "DescribeImageBuilders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeImageBuilders",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeImageBuildersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeImageBuildersRequest,
    output: Schemas_DescribeImageBuildersResult,
    errors: [appStreamErrorResourceNotFoundException],
  }) as const;

const describeImagePermissionsOperation = () =>
  ({
    name: "DescribeImagePermissions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeImagePermissions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeImagePermissionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeImagePermissionsRequest,
    output: Schemas_DescribeImagePermissionsResult,
    errors: [appStreamErrorResourceNotFoundException],
  }) as const;

const describeImagesOperation = () =>
  ({
    name: "DescribeImages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeImages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeImagesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeImagesRequest,
    output: Schemas_DescribeImagesResult,
    errors: [
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const describeSessionsOperation = () =>
  ({
    name: "DescribeSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSessionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSessionsRequest,
    output: Schemas_DescribeSessionsResult,
    errors: [appStreamErrorInvalidParameterCombinationException],
  }) as const;

const describeSoftwareAssociationsOperation = () =>
  ({
    name: "DescribeSoftwareAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeSoftwareAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSoftwareAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSoftwareAssociationsRequest,
    output: Schemas_DescribeSoftwareAssociationsResult,
    errors: [
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const describeStacksOperation = () =>
  ({
    name: "DescribeStacks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeStacks",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeStacksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeStacksRequest,
    output: Schemas_DescribeStacksResult,
    errors: [appStreamErrorResourceNotFoundException],
  }) as const;

const describeThemeForStackOperation = () =>
  ({
    name: "DescribeThemeForStack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeThemeForStack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeThemeForStackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeThemeForStackRequest,
    output: Schemas_DescribeThemeForStackResult,
    errors: [
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const describeUsageReportSubscriptionsOperation = () =>
  ({
    name: "DescribeUsageReportSubscriptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PhotonAdminProxyService.DescribeUsageReportSubscriptions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeUsageReportSubscriptionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeUsageReportSubscriptionsRequest,
    output: Schemas_DescribeUsageReportSubscriptionsResult,
    errors: [
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const describeUserStackAssociationsOperation = () =>
  ({
    name: "DescribeUserStackAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeUserStackAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeUserStackAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeUserStackAssociationsRequest,
    output: Schemas_DescribeUserStackAssociationsResult,
    errors: [
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
    ],
  }) as const;

const describeUsersOperation = () =>
  ({
    name: "DescribeUsers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DescribeUsers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeUsersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeUsersRequest,
    output: Schemas_DescribeUsersResult,
    errors: [
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const disableUserOperation = () =>
  ({
    name: "DisableUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DisableUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisableUserRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisableUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [appStreamErrorResourceNotFoundException],
  }) as const;

const disassociateAppBlockBuilderAppBlockOperation = () =>
  ({
    name: "DisassociateAppBlockBuilderAppBlock",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PhotonAdminProxyService.DisassociateAppBlockBuilderAppBlock",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateAppBlockBuilderAppBlockRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateAppBlockBuilderAppBlockRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateApplicationFleetOperation = () =>
  ({
    name: "DisassociateApplicationFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DisassociateApplicationFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateApplicationFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateApplicationFleetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
    ],
  }) as const;

const disassociateApplicationFromEntitlementOperation = () =>
  ({
    name: "DisassociateApplicationFromEntitlement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PhotonAdminProxyService.DisassociateApplicationFromEntitlement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateApplicationFromEntitlementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateApplicationFromEntitlementRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorEntitlementNotFoundException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateFleetOperation = () =>
  ({
    name: "DisassociateFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DisassociateFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateFleetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateSoftwareFromImageBuilderOperation = () =>
  ({
    name: "DisassociateSoftwareFromImageBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PhotonAdminProxyService.DisassociateSoftwareFromImageBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateSoftwareFromImageBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateSoftwareFromImageBuilderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const drainSessionInstanceOperation = () =>
  ({
    name: "DrainSessionInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.DrainSessionInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DrainSessionInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DrainSessionInstanceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const enableUserOperation = () =>
  ({
    name: "EnableUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.EnableUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EnableUserRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EnableUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const expireSessionOperation = () =>
  ({
    name: "ExpireSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.ExpireSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ExpireSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ExpireSessionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const getExportImageTaskOperation = () =>
  ({
    name: "GetExportImageTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.GetExportImageTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetExportImageTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetExportImageTaskRequest,
    output: Schemas_GetExportImageTaskResult,
    errors: [
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const listAssociatedFleetsOperation = () =>
  ({
    name: "ListAssociatedFleets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.ListAssociatedFleets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListAssociatedFleetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAssociatedFleetsRequest,
    output: Schemas_ListAssociatedFleetsResult,
    errors: [],
  }) as const;

const listAssociatedStacksOperation = () =>
  ({
    name: "ListAssociatedStacks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.ListAssociatedStacks",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListAssociatedStacksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAssociatedStacksRequest,
    output: Schemas_ListAssociatedStacksResult,
    errors: [],
  }) as const;

const listEntitledApplicationsOperation = () =>
  ({
    name: "ListEntitledApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.ListEntitledApplications",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListEntitledApplicationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEntitledApplicationsRequest,
    output: Schemas_ListEntitledApplicationsResult,
    errors: [
      appStreamErrorEntitlementNotFoundException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const listExportImageTasksOperation = () =>
  ({
    name: "ListExportImageTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.ListExportImageTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListExportImageTasksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListExportImageTasksRequest,
    output: Schemas_ListExportImageTasksResult,
    errors: [appStreamErrorOperationNotPermittedException],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.ListTagsForResource",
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
    errors: [appStreamErrorResourceNotFoundException],
  }) as const;

const startAppBlockBuilderOperation = () =>
  ({
    name: "StartAppBlockBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.StartAppBlockBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartAppBlockBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartAppBlockBuilderRequest,
    output: Schemas_StartAppBlockBuilderResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const startFleetOperation = () =>
  ({
    name: "StartFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.StartFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartFleetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const startImageBuilderOperation = () =>
  ({
    name: "StartImageBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.StartImageBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartImageBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartImageBuilderRequest,
    output: Schemas_StartImageBuilderResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const startSoftwareDeploymentToImageBuilderOperation = () =>
  ({
    name: "StartSoftwareDeploymentToImageBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PhotonAdminProxyService.StartSoftwareDeploymentToImageBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartSoftwareDeploymentToImageBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartSoftwareDeploymentToImageBuilderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const stopAppBlockBuilderOperation = () =>
  ({
    name: "StopAppBlockBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.StopAppBlockBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopAppBlockBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopAppBlockBuilderRequest,
    output: Schemas_StopAppBlockBuilderResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const stopFleetOperation = () =>
  ({
    name: "StopFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.StopFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopFleetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const stopImageBuilderOperation = () =>
  ({
    name: "StopImageBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.StopImageBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopImageBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopImageBuilderRequest,
    output: Schemas_StopImageBuilderResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.TagResource",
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
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorLimitExceededException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.UntagResource",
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
    errors: [appStreamErrorResourceNotFoundException],
  }) as const;

const updateAppBlockBuilderOperation = () =>
  ({
    name: "UpdateAppBlockBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.UpdateAppBlockBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateAppBlockBuilderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateAppBlockBuilderRequest,
    output: Schemas_UpdateAppBlockBuilderResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.UpdateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: Schemas_UpdateApplicationResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const updateDirectoryConfigOperation = () =>
  ({
    name: "UpdateDirectoryConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.UpdateDirectoryConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDirectoryConfigRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDirectoryConfigRequest,
    output: Schemas_UpdateDirectoryConfigResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidRoleException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const updateEntitlementOperation = () =>
  ({
    name: "UpdateEntitlement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.UpdateEntitlement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateEntitlementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateEntitlementRequest,
    output: Schemas_UpdateEntitlementResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorEntitlementNotFoundException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const updateFleetOperation = () =>
  ({
    name: "UpdateFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.UpdateFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateFleetRequest,
    output: Schemas_UpdateFleetResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const updateImagePermissionsOperation = () =>
  ({
    name: "UpdateImagePermissions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.UpdateImagePermissions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateImagePermissionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateImagePermissionsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      appStreamErrorLimitExceededException,
      appStreamErrorResourceNotAvailableException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const updateStackOperation = () =>
  ({
    name: "UpdateStack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.UpdateStack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateStackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateStackRequest,
    output: Schemas_UpdateStackResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceInUseException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

const updateThemeForStackOperation = () =>
  ({
    name: "UpdateThemeForStack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.UpdateThemeForStack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateThemeForStackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateThemeForStackRequest,
    output: Schemas_UpdateThemeForStackResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotFoundException,
    ],
  }) as const;

/** Associates the specified app block builder with the specified app block. */
export const makeAssociateAppBlockBuilderAppBlock = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      associateAppBlockBuilderAppBlockOperation(),
    ),
  );

/** Associates the specified application with the specified fleet. This is only supported for Elastic fleets. */
export const makeAssociateApplicationFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(associateApplicationFleetOperation()),
  );

/** Associates an application to entitle. Success means AWS accepted the request. */
export const makeAssociateApplicationToEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      associateApplicationToEntitlementOperation(),
    ),
  );

/** Associates the specified fleet with the specified stack. Success means AWS accepted the request. */
export const makeAssociateFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(associateFleetOperation()),
  );

/** Associates license included application(s) with an existing image builder instance. Success means AWS accepted the request. */
export const makeAssociateSoftwareToImageBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      associateSoftwareToImageBuilderOperation(),
    ),
  );

/** Associates the specified users with the specified stacks. Users in a user pool cannot be assigned to stacks with fleets that are joined to an Active Directory domain. */
export const makeBatchAssociateUserStack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(batchAssociateUserStackOperation()),
  );

/** Disassociates the specified users from the specified stacks. */
export const makeBatchDisassociateUserStack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(batchDisassociateUserStackOperation()),
  );

/** Copies the image within the same region or to a new region within the same AWS account. Note that any tags you added to the image will not be copied. */
export const makeCopyImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(copyImageOperation()),
  );

/** Creates an app block. */
export const makeCreateAppBlock = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createAppBlockOperation()),
  );

/** Creates an app block builder. */
export const makeCreateAppBlockBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createAppBlockBuilderOperation()),
  );

/** Creates a URL to start a create app block builder streaming session. */
export const makeCreateAppBlockBuilderStreamingURL = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      createAppBlockBuilderStreamingURLOperation(),
    ),
  );

/** Creates an application. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createApplicationOperation()),
  );

/** Creates a Directory Config object in WorkSpaces Applications. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains. */
export const makeCreateDirectoryConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createDirectoryConfigOperation()),
  );

/** Creates a new entitlement. Entitlements control access to specific applications within a stack, based on user attributes. Entitlements apply to SAML 2.0 federated user identities. WorkSpaces Applications user pool and streaming URL users are entitled to all applications in a stack. Entitlements don't apply to the desktop stream view application, or to applications managed by a dynamic app provider using the Dynamic Application Framework. */
export const makeCreateEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createEntitlementOperation()),
  );

/** Creates a task to export a WorkSpaces Applications image to an EC2 AMI. This allows you to use your customized WorkSpaces Applications images with other AWS services or for backup purposes. */
export const makeCreateExportImageTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createExportImageTaskOperation()),
  );

/** Creates a fleet. A fleet consists of streaming instances that your users access for their applications and desktops. */
export const makeCreateFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createFleetOperation()),
  );

/** Creates an image builder. An image builder is a virtual machine that is used to create an image. */
export const makeCreateImageBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createImageBuilderOperation()),
  );

/** Creates a URL to start an image builder streaming session. */
export const makeCreateImageBuilderStreamingURL = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      createImageBuilderStreamingURLOperation(),
    ),
  );

/** Creates a custom WorkSpaces Applications image by importing an EC2 AMI. This allows you to use your own customized AMI to create WorkSpaces Applications images that support additional instance types beyond the standard stream.* instances. */
export const makeCreateImportedImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createImportedImageOperation()),
  );

/** Creates a stack to start streaming applications to users. A stack consists of an associated fleet, user access policies, and storage configurations. */
export const makeCreateStack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createStackOperation()),
  );

/** Creates a temporary URL to start an WorkSpaces Applications streaming session for the specified user. A streaming URL enables application streaming to be tested without user setup. */
export const makeCreateStreamingURL = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createStreamingURLOperation()),
  );

/** Creates custom branding that customizes the appearance of the streaming application catalog page. */
export const makeCreateThemeForStack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createThemeForStackOperation()),
  );

/** Creates a new image with the latest Windows operating system updates, driver updates, and WorkSpaces Applications agent software. */
export const makeCreateUpdatedImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createUpdatedImageOperation()),
  );

/** Creates a usage report subscription. Usage reports are generated daily. */
export const makeCreateUsageReportSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      createUsageReportSubscriptionOperation(),
    ),
  );

/** Creates a new user in the user pool. Success means AWS accepted the request. */
export const makeCreateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createUserOperation()),
  );

/** Deletes an app block. Success means AWS accepted the request. */
export const makeDeleteAppBlock = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteAppBlockOperation()),
  );

/** Deletes an app block builder. Success means AWS accepted the request. */
export const makeDeleteAppBlockBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteAppBlockBuilderOperation()),
  );

/** Deletes an application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteApplicationOperation()),
  );

/** Deletes the specified Directory Config object from WorkSpaces Applications. This object includes the information required to join streaming instances to an Active Directory domain. Success means AWS accepted the request. */
export const makeDeleteDirectoryConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteDirectoryConfigOperation()),
  );

/** Deletes the specified entitlement. Success means AWS accepted the request. */
export const makeDeleteEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteEntitlementOperation()),
  );

/** Deletes the specified fleet. Success means AWS accepted the request. */
export const makeDeleteFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteFleetOperation()),
  );

/** Deletes the specified image. You cannot delete an image when it is in use. After you delete an image, you cannot provision new capacity using the image. */
export const makeDeleteImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteImageOperation()),
  );

/** Deletes the specified image builder and releases the capacity. */
export const makeDeleteImageBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteImageBuilderOperation()),
  );

/** Deletes permissions for the specified private image. After you delete permissions for an image, AWS accounts to which you previously granted these permissions can no longer use the image. Success means AWS accepted the request. */
export const makeDeleteImagePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteImagePermissionsOperation()),
  );

/** Deletes the specified stack. After the stack is deleted, the application streaming environment provided by the stack is no longer available to users. Also, any reservations made for application streaming sessions for the stack are released. Success means AWS accepted the request. */
export const makeDeleteStack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteStackOperation()),
  );

/** Deletes custom branding that customizes the appearance of the streaming application catalog page. Success means AWS accepted the request. */
export const makeDeleteThemeForStack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteThemeForStackOperation()),
  );

/** Disables usage report generation. Success means AWS accepted the request. */
export const makeDeleteUsageReportSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      deleteUsageReportSubscriptionOperation(),
    ),
  );

/** Deletes a user from the user pool. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteUserOperation()),
  );

/** Retrieves a list that describes one or more app block builder associations. This call returns one page. Use describeAppBlockBuilderAppBlockAssociationsPages to read subsequent pages. */
export const makeDescribeAppBlockBuilderAppBlockAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      describeAppBlockBuilderAppBlockAssociationsOperation(),
    ),
  );

/** Retrieves a list that describes one or more app block builders. This call returns one page. Use describeAppBlockBuildersPages to read subsequent pages. */
export const makeDescribeAppBlockBuilders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeAppBlockBuildersOperation()),
  );

/** Retrieves a list that describes one or more app blocks. */
export const makeDescribeAppBlocks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeAppBlocksOperation()),
  );

/** Retrieves license included application usage information. */
export const makeDescribeAppLicenseUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeAppLicenseUsageOperation()),
  );

/** Retrieves a list that describes one or more application fleet associations. Either ApplicationArn or FleetName must be specified. */
export const makeDescribeApplicationFleetAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      describeApplicationFleetAssociationsOperation(),
    ),
  );

/** Retrieves a list that describes one or more applications. */
export const makeDescribeApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeApplicationsOperation()),
  );

/** Retrieves a list that describes one or more specified Directory Config objects for WorkSpaces Applications, if the names for these objects are provided. Otherwise, all Directory Config objects in the account are described. These objects include the configuration information required to join fleets and image builders to Microsoft Active Directory domains. */
export const makeDescribeDirectoryConfigs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeDirectoryConfigsOperation()),
  );

/** Retrieves a list that describes one of more entitlements. */
export const makeDescribeEntitlements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeEntitlementsOperation()),
  );

/** Retrieves a list that describes one or more specified fleets, if the fleet names are provided. Otherwise, all fleets in the account are described. */
export const makeDescribeFleets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeFleetsOperation()),
  );

/** Retrieves a list that describes one or more specified image builders, if the image builder names are provided. Otherwise, all image builders in the account are described. */
export const makeDescribeImageBuilders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeImageBuildersOperation()),
  );

/** Retrieves a list that describes the permissions for shared AWS account IDs on a private image that you own. This call returns one page. Use describeImagePermissionsPages to read subsequent pages. */
export const makeDescribeImagePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeImagePermissionsOperation()),
  );

/** Retrieves a list that describes one or more specified images, if the image names or image ARNs are provided. Otherwise, all images in the account are described. This call returns one page. Use describeImagesPages to read subsequent pages. */
export const makeDescribeImages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeImagesOperation()),
  );

/** Retrieves a list that describes the streaming sessions for a specified stack and fleet. If a UserId is provided for the stack and fleet, only streaming sessions for that user are described. If an authentication type is not provided, the default is to authenticate users using a streaming URL. */
export const makeDescribeSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeSessionsOperation()),
  );

/** Retrieves license included application associations for a specified resource. */
export const makeDescribeSoftwareAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      describeSoftwareAssociationsOperation(),
    ),
  );

/** Retrieves a list that describes one or more specified stacks, if the stack names are provided. Otherwise, all stacks in the account are described. */
export const makeDescribeStacks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeStacksOperation()),
  );

/** Retrieves a list that describes the theme for a specified stack. A theme is custom branding that customizes the appearance of the streaming application catalog page. */
export const makeDescribeThemeForStack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeThemeForStackOperation()),
  );

/** Retrieves a list that describes one or more usage report subscriptions. */
export const makeDescribeUsageReportSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      describeUsageReportSubscriptionsOperation(),
    ),
  );

/** Retrieves a list that describes the UserStackAssociation objects. You must specify either or both of the following: */
export const makeDescribeUserStackAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      describeUserStackAssociationsOperation(),
    ),
  );

/** Retrieves a list that describes one or more specified users in the user pool. */
export const makeDescribeUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeUsersOperation()),
  );

/** Disables the specified user in the user pool. Users can't sign in to WorkSpaces Applications until they are re-enabled. This action does not delete the user. Success means AWS accepted the request. */
export const makeDisableUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(disableUserOperation()),
  );

/** Disassociates a specified app block builder from a specified app block. Success means AWS accepted the request. */
export const makeDisassociateAppBlockBuilderAppBlock = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      disassociateAppBlockBuilderAppBlockOperation(),
    ),
  );

/** Disassociates the specified application from the fleet. Success means AWS accepted the request. */
export const makeDisassociateApplicationFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      disassociateApplicationFleetOperation(),
    ),
  );

/** Deletes the specified application from the specified entitlement. Success means AWS accepted the request. */
export const makeDisassociateApplicationFromEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      disassociateApplicationFromEntitlementOperation(),
    ),
  );

/** Disassociates the specified fleet from the specified stack. Success means AWS accepted the request. */
export const makeDisassociateFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(disassociateFleetOperation()),
  );

/** Removes license included application(s) association(s) from an image builder instance. Success means AWS accepted the request. */
export const makeDisassociateSoftwareFromImageBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      disassociateSoftwareFromImageBuilderOperation(),
    ),
  );

/** Drains the instance hosting the specified streaming session. The instance stops accepting new sessions while existing sessions continue uninterrupted. Once all sessions end, the instance is reclaimed and replaced. This only applies to multi-session fleets. Success means AWS accepted the request. */
export const makeDrainSessionInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(drainSessionInstanceOperation()),
  );

/** Enables a user in the user pool. After being enabled, users can sign in to WorkSpaces Applications and open applications from the stacks to which they are assigned. Success means AWS accepted the request. */
export const makeEnableUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(enableUserOperation()),
  );

/** Immediately stops the specified streaming session. Success means AWS accepted the request. */
export const makeExpireSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(expireSessionOperation()),
  );

/** Retrieves information about an export image task, including its current state, progress, and any error details. */
export const makeGetExportImageTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(getExportImageTaskOperation()),
  );

/** Retrieves the name of the fleet that is associated with the specified stack. */
export const makeListAssociatedFleets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(listAssociatedFleetsOperation()),
  );

/** Retrieves the name of the stack with which the specified fleet is associated. */
export const makeListAssociatedStacks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(listAssociatedStacksOperation()),
  );

/** Retrieves a list of entitled applications. */
export const makeListEntitledApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(listEntitledApplicationsOperation()),
  );

/** Lists export image tasks, with optional filtering and pagination. Use this operation to monitor the status of multiple export operations. */
export const makeListExportImageTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(listExportImageTasksOperation()),
  );

/** Retrieves a list of all tags for the specified WorkSpaces Applications resource. You can tag WorkSpaces Applications image builders, images, fleets, and stacks. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(listTagsForResourceOperation()),
  );

/** Starts an app block builder. */
export const makeStartAppBlockBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(startAppBlockBuilderOperation()),
  );

/** Starts the specified fleet. Success means AWS accepted the request. */
export const makeStartFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(startFleetOperation()),
  );

/** Starts the specified image builder. */
export const makeStartImageBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(startImageBuilderOperation()),
  );

/** Initiates license included applications deployment to an image builder instance. Success means AWS accepted the request. */
export const makeStartSoftwareDeploymentToImageBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      startSoftwareDeploymentToImageBuilderOperation(),
    ),
  );

/** Stops an app block builder. */
export const makeStopAppBlockBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(stopAppBlockBuilderOperation()),
  );

/** Stops the specified fleet. Success means AWS accepted the request. */
export const makeStopFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(stopFleetOperation()),
  );

/** Stops the specified image builder. */
export const makeStopImageBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(stopImageBuilderOperation()),
  );

/** Adds or overwrites one or more tags for the specified WorkSpaces Applications resource. You can tag WorkSpaces Applications image builders, images, fleets, and stacks. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(tagResourceOperation()),
  );

/** Disassociates one or more specified tags from the specified WorkSpaces Applications resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(untagResourceOperation()),
  );

/** Updates an app block builder. */
export const makeUpdateAppBlockBuilder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateAppBlockBuilderOperation()),
  );

/** Updates the specified application. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateApplicationOperation()),
  );

/** Updates the specified Directory Config object in WorkSpaces Applications. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains. */
export const makeUpdateDirectoryConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateDirectoryConfigOperation()),
  );

/** Updates the specified entitlement. */
export const makeUpdateEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateEntitlementOperation()),
  );

/** Updates the specified fleet. */
export const makeUpdateFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateFleetOperation()),
  );

/** Adds or updates permissions for the specified private image. Success means AWS accepted the request. */
export const makeUpdateImagePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateImagePermissionsOperation()),
  );

/** Updates the specified fields for the specified stack. */
export const makeUpdateStack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateStackOperation()),
  );

/** Updates custom branding that customizes the appearance of the streaming application catalog page. */
export const makeUpdateThemeForStack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateThemeForStackOperation()),
  );

/** The makeAppStreamClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppStreamClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(appStreamService);
    const bindOperationPages = aws.bindOperationPages(appStreamService);
    const describeAppBlockBuilderAppBlockAssociationsOperationDefinition =
      describeAppBlockBuilderAppBlockAssociationsOperation();
    const describeAppBlockBuildersOperationDefinition =
      describeAppBlockBuildersOperation();
    const describeImagePermissionsOperationDefinition =
      describeImagePermissionsOperation();
    const describeImagesOperationDefinition = describeImagesOperation();
    return {
      /** Associates the specified app block builder with the specified app block. */
      associateAppBlockBuilderAppBlock: bindOperation(
        associateAppBlockBuilderAppBlockOperation(),
      ),
      /** Associates the specified application with the specified fleet. This is only supported for Elastic fleets. */
      associateApplicationFleet: bindOperation(
        associateApplicationFleetOperation(),
      ),
      /** Associates an application to entitle. Success means AWS accepted the request. */
      associateApplicationToEntitlement: bindOperation(
        associateApplicationToEntitlementOperation(),
      ),
      /** Associates the specified fleet with the specified stack. Success means AWS accepted the request. */
      associateFleet: bindOperation(associateFleetOperation()),
      /** Associates license included application(s) with an existing image builder instance. Success means AWS accepted the request. */
      associateSoftwareToImageBuilder: bindOperation(
        associateSoftwareToImageBuilderOperation(),
      ),
      /** Associates the specified users with the specified stacks. Users in a user pool cannot be assigned to stacks with fleets that are joined to an Active Directory domain. */
      batchAssociateUserStack: bindOperation(
        batchAssociateUserStackOperation(),
      ),
      /** Disassociates the specified users from the specified stacks. */
      batchDisassociateUserStack: bindOperation(
        batchDisassociateUserStackOperation(),
      ),
      /** Copies the image within the same region or to a new region within the same AWS account. Note that any tags you added to the image will not be copied. */
      copyImage: bindOperation(copyImageOperation()),
      /** Creates an app block. */
      createAppBlock: bindOperation(createAppBlockOperation()),
      /** Creates an app block builder. */
      createAppBlockBuilder: bindOperation(createAppBlockBuilderOperation()),
      /** Creates a URL to start a create app block builder streaming session. */
      createAppBlockBuilderStreamingURL: bindOperation(
        createAppBlockBuilderStreamingURLOperation(),
      ),
      /** Creates an application. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates a Directory Config object in WorkSpaces Applications. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains. */
      createDirectoryConfig: bindOperation(createDirectoryConfigOperation()),
      /** Creates a new entitlement. Entitlements control access to specific applications within a stack, based on user attributes. Entitlements apply to SAML 2.0 federated user identities. WorkSpaces Applications user pool and streaming URL users are entitled to all applications in a stack. Entitlements don't apply to the desktop stream view application, or to applications managed by a dynamic app provider using the Dynamic Application Framework. */
      createEntitlement: bindOperation(createEntitlementOperation()),
      /** Creates a task to export a WorkSpaces Applications image to an EC2 AMI. This allows you to use your customized WorkSpaces Applications images with other AWS services or for backup purposes. */
      createExportImageTask: bindOperation(createExportImageTaskOperation()),
      /** Creates a fleet. A fleet consists of streaming instances that your users access for their applications and desktops. */
      createFleet: bindOperation(createFleetOperation()),
      /** Creates an image builder. An image builder is a virtual machine that is used to create an image. */
      createImageBuilder: bindOperation(createImageBuilderOperation()),
      /** Creates a URL to start an image builder streaming session. */
      createImageBuilderStreamingURL: bindOperation(
        createImageBuilderStreamingURLOperation(),
      ),
      /** Creates a custom WorkSpaces Applications image by importing an EC2 AMI. This allows you to use your own customized AMI to create WorkSpaces Applications images that support additional instance types beyond the standard stream.* instances. */
      createImportedImage: bindOperation(createImportedImageOperation()),
      /** Creates a stack to start streaming applications to users. A stack consists of an associated fleet, user access policies, and storage configurations. */
      createStack: bindOperation(createStackOperation()),
      /** Creates a temporary URL to start an WorkSpaces Applications streaming session for the specified user. A streaming URL enables application streaming to be tested without user setup. */
      createStreamingURL: bindOperation(createStreamingURLOperation()),
      /** Creates custom branding that customizes the appearance of the streaming application catalog page. */
      createThemeForStack: bindOperation(createThemeForStackOperation()),
      /** Creates a new image with the latest Windows operating system updates, driver updates, and WorkSpaces Applications agent software. */
      createUpdatedImage: bindOperation(createUpdatedImageOperation()),
      /** Creates a usage report subscription. Usage reports are generated daily. */
      createUsageReportSubscription: bindOperation(
        createUsageReportSubscriptionOperation(),
      ),
      /** Creates a new user in the user pool. Success means AWS accepted the request. */
      createUser: bindOperation(createUserOperation()),
      /** Deletes an app block. Success means AWS accepted the request. */
      deleteAppBlock: bindOperation(deleteAppBlockOperation()),
      /** Deletes an app block builder. Success means AWS accepted the request. */
      deleteAppBlockBuilder: bindOperation(deleteAppBlockBuilderOperation()),
      /** Deletes an application. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Deletes the specified Directory Config object from WorkSpaces Applications. This object includes the information required to join streaming instances to an Active Directory domain. Success means AWS accepted the request. */
      deleteDirectoryConfig: bindOperation(deleteDirectoryConfigOperation()),
      /** Deletes the specified entitlement. Success means AWS accepted the request. */
      deleteEntitlement: bindOperation(deleteEntitlementOperation()),
      /** Deletes the specified fleet. Success means AWS accepted the request. */
      deleteFleet: bindOperation(deleteFleetOperation()),
      /** Deletes the specified image. You cannot delete an image when it is in use. After you delete an image, you cannot provision new capacity using the image. */
      deleteImage: bindOperation(deleteImageOperation()),
      /** Deletes the specified image builder and releases the capacity. */
      deleteImageBuilder: bindOperation(deleteImageBuilderOperation()),
      /** Deletes permissions for the specified private image. After you delete permissions for an image, AWS accounts to which you previously granted these permissions can no longer use the image. Success means AWS accepted the request. */
      deleteImagePermissions: bindOperation(deleteImagePermissionsOperation()),
      /** Deletes the specified stack. After the stack is deleted, the application streaming environment provided by the stack is no longer available to users. Also, any reservations made for application streaming sessions for the stack are released. Success means AWS accepted the request. */
      deleteStack: bindOperation(deleteStackOperation()),
      /** Deletes custom branding that customizes the appearance of the streaming application catalog page. Success means AWS accepted the request. */
      deleteThemeForStack: bindOperation(deleteThemeForStackOperation()),
      /** Disables usage report generation. Success means AWS accepted the request. */
      deleteUsageReportSubscription: bindOperation(
        deleteUsageReportSubscriptionOperation(),
      ),
      /** Deletes a user from the user pool. Success means AWS accepted the request. */
      deleteUser: bindOperation(deleteUserOperation()),
      /** Retrieves a list that describes one or more app block builder associations. This call returns one page. Use describeAppBlockBuilderAppBlockAssociationsPages to read subsequent pages. */
      describeAppBlockBuilderAppBlockAssociations: bindOperation(
        describeAppBlockBuilderAppBlockAssociationsOperationDefinition,
      ),
      /** Retrieves a list that describes one or more app block builders. This call returns one page. Use describeAppBlockBuildersPages to read subsequent pages. */
      describeAppBlockBuilders: bindOperation(
        describeAppBlockBuildersOperationDefinition,
      ),
      /** Retrieves a list that describes one or more app blocks. */
      describeAppBlocks: bindOperation(describeAppBlocksOperation()),
      /** Retrieves license included application usage information. */
      describeAppLicenseUsage: bindOperation(
        describeAppLicenseUsageOperation(),
      ),
      /** Retrieves a list that describes one or more application fleet associations. Either ApplicationArn or FleetName must be specified. */
      describeApplicationFleetAssociations: bindOperation(
        describeApplicationFleetAssociationsOperation(),
      ),
      /** Retrieves a list that describes one or more applications. */
      describeApplications: bindOperation(describeApplicationsOperation()),
      /** Retrieves a list that describes one or more specified Directory Config objects for WorkSpaces Applications, if the names for these objects are provided. Otherwise, all Directory Config objects in the account are described. These objects include the configuration information required to join fleets and image builders to Microsoft Active Directory domains. */
      describeDirectoryConfigs: bindOperation(
        describeDirectoryConfigsOperation(),
      ),
      /** Retrieves a list that describes one of more entitlements. */
      describeEntitlements: bindOperation(describeEntitlementsOperation()),
      /** Retrieves a list that describes one or more specified fleets, if the fleet names are provided. Otherwise, all fleets in the account are described. */
      describeFleets: bindOperation(describeFleetsOperation()),
      /** Retrieves a list that describes one or more specified image builders, if the image builder names are provided. Otherwise, all image builders in the account are described. */
      describeImageBuilders: bindOperation(describeImageBuildersOperation()),
      /** Retrieves a list that describes the permissions for shared AWS account IDs on a private image that you own. This call returns one page. Use describeImagePermissionsPages to read subsequent pages. */
      describeImagePermissions: bindOperation(
        describeImagePermissionsOperationDefinition,
      ),
      /** Retrieves a list that describes one or more specified images, if the image names or image ARNs are provided. Otherwise, all images in the account are described. This call returns one page. Use describeImagesPages to read subsequent pages. */
      describeImages: bindOperation(describeImagesOperationDefinition),
      /** Retrieves a list that describes the streaming sessions for a specified stack and fleet. If a UserId is provided for the stack and fleet, only streaming sessions for that user are described. If an authentication type is not provided, the default is to authenticate users using a streaming URL. */
      describeSessions: bindOperation(describeSessionsOperation()),
      /** Retrieves license included application associations for a specified resource. */
      describeSoftwareAssociations: bindOperation(
        describeSoftwareAssociationsOperation(),
      ),
      /** Retrieves a list that describes one or more specified stacks, if the stack names are provided. Otherwise, all stacks in the account are described. */
      describeStacks: bindOperation(describeStacksOperation()),
      /** Retrieves a list that describes the theme for a specified stack. A theme is custom branding that customizes the appearance of the streaming application catalog page. */
      describeThemeForStack: bindOperation(describeThemeForStackOperation()),
      /** Retrieves a list that describes one or more usage report subscriptions. */
      describeUsageReportSubscriptions: bindOperation(
        describeUsageReportSubscriptionsOperation(),
      ),
      /** Retrieves a list that describes the UserStackAssociation objects. You must specify either or both of the following: */
      describeUserStackAssociations: bindOperation(
        describeUserStackAssociationsOperation(),
      ),
      /** Retrieves a list that describes one or more specified users in the user pool. */
      describeUsers: bindOperation(describeUsersOperation()),
      /** Disables the specified user in the user pool. Users can't sign in to WorkSpaces Applications until they are re-enabled. This action does not delete the user. Success means AWS accepted the request. */
      disableUser: bindOperation(disableUserOperation()),
      /** Disassociates a specified app block builder from a specified app block. Success means AWS accepted the request. */
      disassociateAppBlockBuilderAppBlock: bindOperation(
        disassociateAppBlockBuilderAppBlockOperation(),
      ),
      /** Disassociates the specified application from the fleet. Success means AWS accepted the request. */
      disassociateApplicationFleet: bindOperation(
        disassociateApplicationFleetOperation(),
      ),
      /** Deletes the specified application from the specified entitlement. Success means AWS accepted the request. */
      disassociateApplicationFromEntitlement: bindOperation(
        disassociateApplicationFromEntitlementOperation(),
      ),
      /** Disassociates the specified fleet from the specified stack. Success means AWS accepted the request. */
      disassociateFleet: bindOperation(disassociateFleetOperation()),
      /** Removes license included application(s) association(s) from an image builder instance. Success means AWS accepted the request. */
      disassociateSoftwareFromImageBuilder: bindOperation(
        disassociateSoftwareFromImageBuilderOperation(),
      ),
      /** Drains the instance hosting the specified streaming session. The instance stops accepting new sessions while existing sessions continue uninterrupted. Once all sessions end, the instance is reclaimed and replaced. This only applies to multi-session fleets. Success means AWS accepted the request. */
      drainSessionInstance: bindOperation(drainSessionInstanceOperation()),
      /** Enables a user in the user pool. After being enabled, users can sign in to WorkSpaces Applications and open applications from the stacks to which they are assigned. Success means AWS accepted the request. */
      enableUser: bindOperation(enableUserOperation()),
      /** Immediately stops the specified streaming session. Success means AWS accepted the request. */
      expireSession: bindOperation(expireSessionOperation()),
      /** Retrieves information about an export image task, including its current state, progress, and any error details. */
      getExportImageTask: bindOperation(getExportImageTaskOperation()),
      /** Retrieves the name of the fleet that is associated with the specified stack. */
      listAssociatedFleets: bindOperation(listAssociatedFleetsOperation()),
      /** Retrieves the name of the stack with which the specified fleet is associated. */
      listAssociatedStacks: bindOperation(listAssociatedStacksOperation()),
      /** Retrieves a list of entitled applications. */
      listEntitledApplications: bindOperation(
        listEntitledApplicationsOperation(),
      ),
      /** Lists export image tasks, with optional filtering and pagination. Use this operation to monitor the status of multiple export operations. */
      listExportImageTasks: bindOperation(listExportImageTasksOperation()),
      /** Retrieves a list of all tags for the specified WorkSpaces Applications resource. You can tag WorkSpaces Applications image builders, images, fleets, and stacks. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts an app block builder. */
      startAppBlockBuilder: bindOperation(startAppBlockBuilderOperation()),
      /** Starts the specified fleet. Success means AWS accepted the request. */
      startFleet: bindOperation(startFleetOperation()),
      /** Starts the specified image builder. */
      startImageBuilder: bindOperation(startImageBuilderOperation()),
      /** Initiates license included applications deployment to an image builder instance. Success means AWS accepted the request. */
      startSoftwareDeploymentToImageBuilder: bindOperation(
        startSoftwareDeploymentToImageBuilderOperation(),
      ),
      /** Stops an app block builder. */
      stopAppBlockBuilder: bindOperation(stopAppBlockBuilderOperation()),
      /** Stops the specified fleet. Success means AWS accepted the request. */
      stopFleet: bindOperation(stopFleetOperation()),
      /** Stops the specified image builder. */
      stopImageBuilder: bindOperation(stopImageBuilderOperation()),
      /** Adds or overwrites one or more tags for the specified WorkSpaces Applications resource. You can tag WorkSpaces Applications image builders, images, fleets, and stacks. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Disassociates one or more specified tags from the specified WorkSpaces Applications resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an app block builder. */
      updateAppBlockBuilder: bindOperation(updateAppBlockBuilderOperation()),
      /** Updates the specified application. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Updates the specified Directory Config object in WorkSpaces Applications. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains. */
      updateDirectoryConfig: bindOperation(updateDirectoryConfigOperation()),
      /** Updates the specified entitlement. */
      updateEntitlement: bindOperation(updateEntitlementOperation()),
      /** Updates the specified fleet. */
      updateFleet: bindOperation(updateFleetOperation()),
      /** Adds or updates permissions for the specified private image. Success means AWS accepted the request. */
      updateImagePermissions: bindOperation(updateImagePermissionsOperation()),
      /** Updates the specified fields for the specified stack. */
      updateStack: bindOperation(updateStackOperation()),
      /** Updates custom branding that customizes the appearance of the streaming application catalog page. */
      updateThemeForStack: bindOperation(updateThemeForStackOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAppBlockBuilderAppBlockAssociationsPages: bindOperationPages(
        describeAppBlockBuilderAppBlockAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAppBlockBuildersPages: bindOperationPages(
        describeAppBlockBuildersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeImagePermissionsPages: bindOperationPages(
        describeImagePermissionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeImagesPages: bindOperationPages(
        describeImagesOperationDefinition,
      ),
    };
  },
);
