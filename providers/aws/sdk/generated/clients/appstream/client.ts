import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateAppBlockBuilderAppBlockRequest,
  AssociateAppBlockBuilderAppBlockResult,
  AssociateApplicationFleetRequest,
  AssociateApplicationFleetResult,
  AssociateApplicationToEntitlementRequest,
  AssociateFleetRequest,
  AssociateSoftwareToImageBuilderRequest,
  BatchAssociateUserStackRequest,
  BatchAssociateUserStackResult,
  BatchDisassociateUserStackRequest,
  BatchDisassociateUserStackResult,
  ConcurrentModificationException,
  CopyImageRequest,
  CopyImageResponse,
  CreateAppBlockBuilderRequest,
  CreateAppBlockBuilderResult,
  CreateAppBlockBuilderStreamingURLRequest,
  CreateAppBlockBuilderStreamingURLResult,
  CreateAppBlockRequest,
  CreateAppBlockResult,
  CreateApplicationRequest,
  CreateApplicationResult,
  CreateDirectoryConfigRequest,
  CreateDirectoryConfigResult,
  CreateEntitlementRequest,
  CreateEntitlementResult,
  CreateExportImageTaskRequest,
  CreateExportImageTaskResult,
  CreateFleetRequest,
  CreateFleetResult,
  CreateImageBuilderRequest,
  CreateImageBuilderResult,
  CreateImageBuilderStreamingURLRequest,
  CreateImageBuilderStreamingURLResult,
  CreateImportedImageRequest,
  CreateImportedImageResult,
  CreateStackRequest,
  CreateStackResult,
  CreateStreamingURLRequest,
  CreateStreamingURLResult,
  CreateThemeForStackRequest,
  CreateThemeForStackResult,
  CreateUpdatedImageRequest,
  CreateUpdatedImageResult,
  CreateUsageReportSubscriptionRequest,
  CreateUsageReportSubscriptionResult,
  CreateUserRequest,
  DeleteAppBlockBuilderRequest,
  DeleteAppBlockRequest,
  DeleteApplicationRequest,
  DeleteDirectoryConfigRequest,
  DeleteEntitlementRequest,
  DeleteFleetRequest,
  DeleteImageBuilderRequest,
  DeleteImageBuilderResult,
  DeleteImagePermissionsRequest,
  DeleteImageRequest,
  DeleteImageResult,
  DeleteStackRequest,
  DeleteThemeForStackRequest,
  DeleteUsageReportSubscriptionRequest,
  DeleteUserRequest,
  DescribeAppBlockBuilderAppBlockAssociationsRequest,
  DescribeAppBlockBuilderAppBlockAssociationsResult,
  DescribeAppBlockBuildersRequest,
  DescribeAppBlockBuildersResult,
  DescribeAppBlocksRequest,
  DescribeAppBlocksResult,
  DescribeAppLicenseUsageRequest,
  DescribeAppLicenseUsageResult,
  DescribeApplicationFleetAssociationsRequest,
  DescribeApplicationFleetAssociationsResult,
  DescribeApplicationsRequest,
  DescribeApplicationsResult,
  DescribeDirectoryConfigsRequest,
  DescribeDirectoryConfigsResult,
  DescribeEntitlementsRequest,
  DescribeEntitlementsResult,
  DescribeFleetsRequest,
  DescribeFleetsResult,
  DescribeImageBuildersRequest,
  DescribeImageBuildersResult,
  DescribeImagePermissionsRequest,
  DescribeImagePermissionsResult,
  DescribeImagesRequest,
  DescribeImagesResult,
  DescribeSessionsRequest,
  DescribeSessionsResult,
  DescribeSoftwareAssociationsRequest,
  DescribeSoftwareAssociationsResult,
  DescribeStacksRequest,
  DescribeStacksResult,
  DescribeThemeForStackRequest,
  DescribeThemeForStackResult,
  DescribeUsageReportSubscriptionsRequest,
  DescribeUsageReportSubscriptionsResult,
  DescribeUserStackAssociationsRequest,
  DescribeUserStackAssociationsResult,
  DescribeUsersRequest,
  DescribeUsersResult,
  DisableUserRequest,
  DisassociateAppBlockBuilderAppBlockRequest,
  DisassociateApplicationFleetRequest,
  DisassociateApplicationFromEntitlementRequest,
  DisassociateFleetRequest,
  DisassociateSoftwareFromImageBuilderRequest,
  DrainSessionInstanceRequest,
  DryRunOperationException,
  EnableUserRequest,
  EntitlementAlreadyExistsException,
  EntitlementNotFoundException,
  ExpireSessionRequest,
  GetExportImageTaskRequest,
  GetExportImageTaskResult,
  IncompatibleImageException,
  InvalidAccountStatusException,
  InvalidParameterCombinationException,
  InvalidRoleException,
  LimitExceededException,
  ListAssociatedFleetsRequest,
  ListAssociatedFleetsResult,
  ListAssociatedStacksRequest,
  ListAssociatedStacksResult,
  ListEntitledApplicationsRequest,
  ListEntitledApplicationsResult,
  ListExportImageTasksRequest,
  ListExportImageTasksResult,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  OperationNotPermittedException,
  RequestLimitExceededException,
  ResourceAlreadyExistsException,
  ResourceInUseException,
  ResourceNotAvailableException,
  ResourceNotFoundException,
  StartAppBlockBuilderRequest,
  StartAppBlockBuilderResult,
  StartFleetRequest,
  StartImageBuilderRequest,
  StartImageBuilderResult,
  StartSoftwareDeploymentToImageBuilderRequest,
  StopAppBlockBuilderRequest,
  StopAppBlockBuilderResult,
  StopFleetRequest,
  StopImageBuilderRequest,
  StopImageBuilderResult,
  TagResourceRequest,
  UntagResourceRequest,
  UpdateAppBlockBuilderRequest,
  UpdateAppBlockBuilderResult,
  UpdateApplicationRequest,
  UpdateApplicationResult,
  UpdateDirectoryConfigRequest,
  UpdateDirectoryConfigResult,
  UpdateEntitlementRequest,
  UpdateEntitlementResult,
  UpdateFleetRequest,
  UpdateFleetResult,
  UpdateImageBuilderRequest,
  UpdateImageBuilderResult,
  UpdateImagePermissionsRequest,
  UpdateStackRequest,
  UpdateStackResult,
  UpdateThemeForStackRequest,
  UpdateThemeForStackResult,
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
  schema: ConcurrentModificationException,
};

const appStreamErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  retryable: null,
  schema: InvalidParameterCombinationException,
};

const appStreamErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const appStreamErrorOperationNotPermittedException = {
  name: "OperationNotPermittedException",
  retryable: null,
  schema: OperationNotPermittedException,
};

const appStreamErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const appStreamErrorEntitlementNotFoundException = {
  name: "EntitlementNotFoundException",
  retryable: null,
  schema: EntitlementNotFoundException,
};

const appStreamErrorIncompatibleImageException = {
  name: "IncompatibleImageException",
  retryable: null,
  schema: IncompatibleImageException,
};

const appStreamErrorInvalidAccountStatusException = {
  name: "InvalidAccountStatusException",
  retryable: null,
  schema: InvalidAccountStatusException,
};

const appStreamErrorRequestLimitExceededException = {
  name: "RequestLimitExceededException",
  retryable: null,
  schema: RequestLimitExceededException,
};

const appStreamErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: ResourceAlreadyExistsException,
};

const appStreamErrorResourceNotAvailableException = {
  name: "ResourceNotAvailableException",
  retryable: null,
  schema: ResourceNotAvailableException,
};

const appStreamErrorInvalidRoleException = {
  name: "InvalidRoleException",
  retryable: null,
  schema: InvalidRoleException,
};

const appStreamErrorEntitlementAlreadyExistsException = {
  name: "EntitlementAlreadyExistsException",
  retryable: null,
  schema: EntitlementAlreadyExistsException,
};

const appStreamErrorDryRunOperationException = {
  name: "DryRunOperationException",
  retryable: null,
  schema: DryRunOperationException,
};

const appStreamErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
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
      payload: AssociateAppBlockBuilderAppBlockRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateAppBlockBuilderAppBlockRequest,
    output: AssociateAppBlockBuilderAppBlockResult,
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
      payload: AssociateApplicationFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateApplicationFleetRequest,
    output: AssociateApplicationFleetResult,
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
      payload: AssociateApplicationToEntitlementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateApplicationToEntitlementRequest,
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
      payload: AssociateFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateFleetRequest,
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
      payload: AssociateSoftwareToImageBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateSoftwareToImageBuilderRequest,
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
      payload: BatchAssociateUserStackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchAssociateUserStackRequest,
    output: BatchAssociateUserStackResult,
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
      payload: BatchDisassociateUserStackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchDisassociateUserStackRequest,
    output: BatchDisassociateUserStackResult,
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
      payload: CopyImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CopyImageRequest,
    output: CopyImageResponse,
    errors: [
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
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
      payload: CreateAppBlockRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAppBlockRequest,
    output: CreateAppBlockResult,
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
      payload: CreateAppBlockBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAppBlockBuilderRequest,
    output: CreateAppBlockBuilderResult,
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
      payload: CreateAppBlockBuilderStreamingURLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAppBlockBuilderStreamingURLRequest,
    output: CreateAppBlockBuilderStreamingURLResult,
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
      payload: CreateApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateApplicationRequest,
    output: CreateApplicationResult,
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
      payload: CreateDirectoryConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDirectoryConfigRequest,
    output: CreateDirectoryConfigResult,
    errors: [
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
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
      payload: CreateEntitlementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateEntitlementRequest,
    output: CreateEntitlementResult,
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
      payload: CreateExportImageTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateExportImageTaskRequest,
    output: CreateExportImageTaskResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorInvalidRoleException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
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
      payload: CreateFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateFleetRequest,
    output: CreateFleetResult,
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
      payload: CreateImageBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateImageBuilderRequest,
    output: CreateImageBuilderResult,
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
      payload: CreateImageBuilderStreamingURLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateImageBuilderStreamingURLRequest,
    output: CreateImageBuilderStreamingURLResult,
    errors: [
      appStreamErrorOperationNotPermittedException,
      appStreamErrorResourceNotAvailableException,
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
      payload: CreateImportedImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateImportedImageRequest,
    output: CreateImportedImageResult,
    errors: [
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
      payload: CreateStackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateStackRequest,
    output: CreateStackResult,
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
      payload: CreateStreamingURLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateStreamingURLRequest,
    output: CreateStreamingURLResult,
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
      payload: CreateThemeForStackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateThemeForStackRequest,
    output: CreateThemeForStackResult,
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
      payload: CreateUpdatedImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateUpdatedImageRequest,
    output: CreateUpdatedImageResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
      appStreamErrorResourceAlreadyExistsException,
      appStreamErrorResourceNotAvailableException,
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
      payload: CreateUsageReportSubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateUsageReportSubscriptionRequest,
    output: CreateUsageReportSubscriptionResult,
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
      payload: CreateUserRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateUserRequest,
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
      payload: DeleteAppBlockRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAppBlockRequest,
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
      payload: DeleteAppBlockBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAppBlockBuilderRequest,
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
      payload: DeleteApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationRequest,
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
      payload: DeleteDirectoryConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDirectoryConfigRequest,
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
      payload: DeleteEntitlementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteEntitlementRequest,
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
      payload: DeleteFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFleetRequest,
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
      payload: DeleteImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteImageRequest,
    output: DeleteImageResult,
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
      payload: DeleteImageBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteImageBuilderRequest,
    output: DeleteImageBuilderResult,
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
      payload: DeleteImagePermissionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteImagePermissionsRequest,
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
      payload: DeleteStackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteStackRequest,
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
      payload: DeleteThemeForStackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteThemeForStackRequest,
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
      payload: DeleteUsageReportSubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteUsageReportSubscriptionRequest,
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
      payload: DeleteUserRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteUserRequest,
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
      payload: DescribeAppBlockBuilderAppBlockAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAppBlockBuilderAppBlockAssociationsRequest,
    output: DescribeAppBlockBuilderAppBlockAssociationsResult,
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
      payload: DescribeAppBlockBuildersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAppBlockBuildersRequest,
    output: DescribeAppBlockBuildersResult,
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
      payload: DescribeAppBlocksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAppBlocksRequest,
    output: DescribeAppBlocksResult,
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
      payload: DescribeAppLicenseUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAppLicenseUsageRequest,
    output: DescribeAppLicenseUsageResult,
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
      payload: DescribeApplicationFleetAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeApplicationFleetAssociationsRequest,
    output: DescribeApplicationFleetAssociationsResult,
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
      payload: DescribeApplicationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeApplicationsRequest,
    output: DescribeApplicationsResult,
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
      payload: DescribeDirectoryConfigsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDirectoryConfigsRequest,
    output: DescribeDirectoryConfigsResult,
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
      payload: DescribeEntitlementsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEntitlementsRequest,
    output: DescribeEntitlementsResult,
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
      payload: DescribeFleetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFleetsRequest,
    output: DescribeFleetsResult,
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
      payload: DescribeImageBuildersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeImageBuildersRequest,
    output: DescribeImageBuildersResult,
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
      payload: DescribeImagePermissionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeImagePermissionsRequest,
    output: DescribeImagePermissionsResult,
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
      payload: DescribeImagesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeImagesRequest,
    output: DescribeImagesResult,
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
      payload: DescribeSessionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSessionsRequest,
    output: DescribeSessionsResult,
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
      payload: DescribeSoftwareAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSoftwareAssociationsRequest,
    output: DescribeSoftwareAssociationsResult,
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
      payload: DescribeStacksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeStacksRequest,
    output: DescribeStacksResult,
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
      payload: DescribeThemeForStackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeThemeForStackRequest,
    output: DescribeThemeForStackResult,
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
      payload: DescribeUsageReportSubscriptionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeUsageReportSubscriptionsRequest,
    output: DescribeUsageReportSubscriptionsResult,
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
      payload: DescribeUserStackAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeUserStackAssociationsRequest,
    output: DescribeUserStackAssociationsResult,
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
      payload: DescribeUsersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeUsersRequest,
    output: DescribeUsersResult,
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
      payload: DisableUserRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableUserRequest,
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
      payload: DisassociateAppBlockBuilderAppBlockRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateAppBlockBuilderAppBlockRequest,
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
      payload: DisassociateApplicationFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateApplicationFleetRequest,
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
      payload: DisassociateApplicationFromEntitlementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateApplicationFromEntitlementRequest,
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
      payload: DisassociateFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateFleetRequest,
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
      payload: DisassociateSoftwareFromImageBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateSoftwareFromImageBuilderRequest,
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
      payload: DrainSessionInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DrainSessionInstanceRequest,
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
      payload: EnableUserRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableUserRequest,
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
      payload: ExpireSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ExpireSessionRequest,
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
      payload: GetExportImageTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetExportImageTaskRequest,
    output: GetExportImageTaskResult,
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
      payload: ListAssociatedFleetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAssociatedFleetsRequest,
    output: ListAssociatedFleetsResult,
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
      payload: ListAssociatedStacksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAssociatedStacksRequest,
    output: ListAssociatedStacksResult,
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
      payload: ListEntitledApplicationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEntitledApplicationsRequest,
    output: ListEntitledApplicationsResult,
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
      payload: ListExportImageTasksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListExportImageTasksRequest,
    output: ListExportImageTasksResult,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: StartAppBlockBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartAppBlockBuilderRequest,
    output: StartAppBlockBuilderResult,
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
      payload: StartFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartFleetRequest,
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
      payload: StartImageBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartImageBuilderRequest,
    output: StartImageBuilderResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorLimitExceededException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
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
      payload: StartSoftwareDeploymentToImageBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartSoftwareDeploymentToImageBuilderRequest,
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
      payload: StopAppBlockBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopAppBlockBuilderRequest,
    output: StopAppBlockBuilderResult,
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
      payload: StopFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopFleetRequest,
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
      payload: StopImageBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopImageBuilderRequest,
    output: StopImageBuilderResult,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateAppBlockBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAppBlockBuilderRequest,
    output: UpdateAppBlockBuilderResult,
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
      payload: UpdateApplicationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateApplicationRequest,
    output: UpdateApplicationResult,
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
      payload: UpdateDirectoryConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDirectoryConfigRequest,
    output: UpdateDirectoryConfigResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidParameterCombinationException,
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
      payload: UpdateEntitlementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateEntitlementRequest,
    output: UpdateEntitlementResult,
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
      payload: UpdateFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFleetRequest,
    output: UpdateFleetResult,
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

const updateImageBuilderOperation = () =>
  ({
    name: "UpdateImageBuilder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PhotonAdminProxyService.UpdateImageBuilder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateImageBuilderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateImageBuilderRequest,
    output: UpdateImageBuilderResult,
    errors: [
      appStreamErrorConcurrentModificationException,
      appStreamErrorIncompatibleImageException,
      appStreamErrorInvalidAccountStatusException,
      appStreamErrorInvalidParameterCombinationException,
      appStreamErrorOperationNotPermittedException,
      appStreamErrorRequestLimitExceededException,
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
      payload: UpdateImagePermissionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateImagePermissionsRequest,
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
      payload: UpdateStackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateStackRequest,
    output: UpdateStackResult,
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
      payload: UpdateThemeForStackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateThemeForStackRequest,
    output: UpdateThemeForStackResult,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      associateAppBlockBuilderAppBlockOperation(),
    ),
  );

/** Associates the specified application with the specified fleet. This is only supported for Elastic fleets. */
export const makeAssociateApplicationFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(associateApplicationFleetOperation()),
  );

/** Associates an application to entitle. Success means AWS accepted the request. */
export const makeAssociateApplicationToEntitlement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      associateApplicationToEntitlementOperation(),
    ),
  );

/** Associates the specified fleet with the specified stack. Success means AWS accepted the request. */
export const makeAssociateFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(associateFleetOperation()),
  );

/** Associates license included application(s) with an existing image builder instance. Success means AWS accepted the request. */
export const makeAssociateSoftwareToImageBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      associateSoftwareToImageBuilderOperation(),
    ),
  );

/** Associates the specified users with the specified stacks. Users in a user pool cannot be assigned to stacks with fleets that are joined to an Active Directory domain. */
export const makeBatchAssociateUserStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(batchAssociateUserStackOperation()),
  );

/** Disassociates the specified users from the specified stacks. */
export const makeBatchDisassociateUserStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(batchDisassociateUserStackOperation()),
  );

/** Copies the image within the same region or to a new region within the same AWS account. Note that any tags you added to the image will not be copied. */
export const makeCopyImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(copyImageOperation()),
  );

/** Creates an app block. */
export const makeCreateAppBlock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createAppBlockOperation()),
  );

/** Creates an app block builder. */
export const makeCreateAppBlockBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createAppBlockBuilderOperation()),
  );

/** Creates a URL to start a create app block builder streaming session. */
export const makeCreateAppBlockBuilderStreamingURL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      createAppBlockBuilderStreamingURLOperation(),
    ),
  );

/** Creates an application. */
export const makeCreateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createApplicationOperation()),
  );

/** Creates a Directory Config object in WorkSpaces Applications. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains. */
export const makeCreateDirectoryConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createDirectoryConfigOperation()),
  );

/** Creates a new entitlement. Entitlements control access to specific applications within a stack, based on user attributes. Entitlements apply to SAML 2.0 federated user identities. WorkSpaces Applications user pool and streaming URL users are entitled to all applications in a stack. Entitlements don't apply to the desktop stream view application, or to applications managed by a dynamic app provider using the Dynamic Application Framework. */
export const makeCreateEntitlement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createEntitlementOperation()),
  );

/** Creates a task to export a WorkSpaces Applications image to an EC2 AMI. This allows you to use your customized WorkSpaces Applications images with other AWS services or for backup purposes. */
export const makeCreateExportImageTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createExportImageTaskOperation()),
  );

/** Creates a fleet. A fleet consists of streaming instances that your users access for their applications and desktops. */
export const makeCreateFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createFleetOperation()),
  );

/** Creates an image builder. An image builder is a virtual machine that is used to create an image. */
export const makeCreateImageBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createImageBuilderOperation()),
  );

/** Creates a URL to start an image builder streaming session. */
export const makeCreateImageBuilderStreamingURL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      createImageBuilderStreamingURLOperation(),
    ),
  );

/** Creates a custom WorkSpaces Applications image by importing an EC2 AMI. This allows you to use your own customized AMI to create WorkSpaces Applications images that support additional instance types beyond the standard stream.* instances. */
export const makeCreateImportedImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createImportedImageOperation()),
  );

/** Creates a stack to start streaming applications to users. A stack consists of an associated fleet, user access policies, and storage configurations. */
export const makeCreateStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createStackOperation()),
  );

/** Creates a temporary URL to start an WorkSpaces Applications streaming session for the specified user. A streaming URL enables application streaming to be tested without user setup. */
export const makeCreateStreamingURL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createStreamingURLOperation()),
  );

/** Creates custom branding that customizes the appearance of the streaming application catalog page. */
export const makeCreateThemeForStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createThemeForStackOperation()),
  );

/** Creates a new image with the latest Windows operating system updates, driver updates, and WorkSpaces Applications agent software. */
export const makeCreateUpdatedImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createUpdatedImageOperation()),
  );

/** Creates a usage report subscription. Usage reports are generated daily. */
export const makeCreateUsageReportSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      createUsageReportSubscriptionOperation(),
    ),
  );

/** Creates a new user in the user pool. Success means AWS accepted the request. */
export const makeCreateUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(createUserOperation()),
  );

/** Deletes an app block. Success means AWS accepted the request. */
export const makeDeleteAppBlock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteAppBlockOperation()),
  );

/** Deletes an app block builder. Success means AWS accepted the request. */
export const makeDeleteAppBlockBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteAppBlockBuilderOperation()),
  );

/** Deletes an application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteApplicationOperation()),
  );

/** Deletes the specified Directory Config object from WorkSpaces Applications. This object includes the information required to join streaming instances to an Active Directory domain. Success means AWS accepted the request. */
export const makeDeleteDirectoryConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteDirectoryConfigOperation()),
  );

/** Deletes the specified entitlement. Success means AWS accepted the request. */
export const makeDeleteEntitlement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteEntitlementOperation()),
  );

/** Deletes the specified fleet. Success means AWS accepted the request. */
export const makeDeleteFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteFleetOperation()),
  );

/** Deletes the specified image. You cannot delete an image when it is in use. After you delete an image, you cannot provision new capacity using the image. */
export const makeDeleteImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteImageOperation()),
  );

/** Deletes the specified image builder and releases the capacity. */
export const makeDeleteImageBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteImageBuilderOperation()),
  );

/** Deletes permissions for the specified private image. After you delete permissions for an image, AWS accounts to which you previously granted these permissions can no longer use the image. Success means AWS accepted the request. */
export const makeDeleteImagePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteImagePermissionsOperation()),
  );

/** Deletes the specified stack. After the stack is deleted, the application streaming environment provided by the stack is no longer available to users. Also, any reservations made for application streaming sessions for the stack are released. Success means AWS accepted the request. */
export const makeDeleteStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteStackOperation()),
  );

/** Deletes custom branding that customizes the appearance of the streaming application catalog page. Success means AWS accepted the request. */
export const makeDeleteThemeForStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteThemeForStackOperation()),
  );

/** Disables usage report generation. Success means AWS accepted the request. */
export const makeDeleteUsageReportSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      deleteUsageReportSubscriptionOperation(),
    ),
  );

/** Deletes a user from the user pool. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(deleteUserOperation()),
  );

/** Retrieves a list that describes one or more app block builder associations. This call returns one page. Use describeAppBlockBuilderAppBlockAssociationsPages to read subsequent pages. */
export const makeDescribeAppBlockBuilderAppBlockAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      describeAppBlockBuilderAppBlockAssociationsOperation(),
    ),
  );

/** Retrieves a list that describes one or more app block builders. This call returns one page. Use describeAppBlockBuildersPages to read subsequent pages. */
export const makeDescribeAppBlockBuilders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeAppBlockBuildersOperation()),
  );

/** Retrieves a list that describes one or more app blocks. */
export const makeDescribeAppBlocks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeAppBlocksOperation()),
  );

/** Retrieves license included application usage information. */
export const makeDescribeAppLicenseUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeAppLicenseUsageOperation()),
  );

/** Retrieves a list that describes one or more application fleet associations. Either ApplicationArn or FleetName must be specified. */
export const makeDescribeApplicationFleetAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      describeApplicationFleetAssociationsOperation(),
    ),
  );

/** Retrieves a list that describes one or more applications. */
export const makeDescribeApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeApplicationsOperation()),
  );

/** Retrieves a list that describes one or more specified Directory Config objects for WorkSpaces Applications, if the names for these objects are provided. Otherwise, all Directory Config objects in the account are described. These objects include the configuration information required to join fleets and image builders to Microsoft Active Directory domains. */
export const makeDescribeDirectoryConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeDirectoryConfigsOperation()),
  );

/** Retrieves a list that describes one of more entitlements. */
export const makeDescribeEntitlements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeEntitlementsOperation()),
  );

/** Retrieves a list that describes one or more specified fleets, if the fleet names are provided. Otherwise, all fleets in the account are described. */
export const makeDescribeFleets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeFleetsOperation()),
  );

/** Retrieves a list that describes one or more specified image builders, if the image builder names are provided. Otherwise, all image builders in the account are described. */
export const makeDescribeImageBuilders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeImageBuildersOperation()),
  );

/** Retrieves a list that describes the permissions for shared AWS account IDs on a private image that you own. This call returns one page. Use describeImagePermissionsPages to read subsequent pages. */
export const makeDescribeImagePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeImagePermissionsOperation()),
  );

/** Retrieves a list that describes one or more specified images, if the image names or image ARNs are provided. Otherwise, all images in the account are described. This call returns one page. Use describeImagesPages to read subsequent pages. */
export const makeDescribeImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeImagesOperation()),
  );

/** Retrieves a list that describes the streaming sessions for a specified stack and fleet. If a UserId is provided for the stack and fleet, only streaming sessions for that user are described. If an authentication type is not provided, the default is to authenticate users using a streaming URL. */
export const makeDescribeSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeSessionsOperation()),
  );

/** Retrieves license included application associations for a specified resource. */
export const makeDescribeSoftwareAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      describeSoftwareAssociationsOperation(),
    ),
  );

/** Retrieves a list that describes one or more specified stacks, if the stack names are provided. Otherwise, all stacks in the account are described. */
export const makeDescribeStacks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeStacksOperation()),
  );

/** Retrieves a list that describes the theme for a specified stack. A theme is custom branding that customizes the appearance of the streaming application catalog page. */
export const makeDescribeThemeForStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeThemeForStackOperation()),
  );

/** Retrieves a list that describes one or more usage report subscriptions. */
export const makeDescribeUsageReportSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      describeUsageReportSubscriptionsOperation(),
    ),
  );

/** Retrieves a list that describes the UserStackAssociation objects. You must specify either or both of the following: */
export const makeDescribeUserStackAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      describeUserStackAssociationsOperation(),
    ),
  );

/** Retrieves a list that describes one or more specified users in the user pool. */
export const makeDescribeUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(describeUsersOperation()),
  );

/** Disables the specified user in the user pool. Users can't sign in to WorkSpaces Applications until they are re-enabled. This action does not delete the user. Success means AWS accepted the request. */
export const makeDisableUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(disableUserOperation()),
  );

/** Disassociates a specified app block builder from a specified app block. Success means AWS accepted the request. */
export const makeDisassociateAppBlockBuilderAppBlock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      disassociateAppBlockBuilderAppBlockOperation(),
    ),
  );

/** Disassociates the specified application from the fleet. Success means AWS accepted the request. */
export const makeDisassociateApplicationFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      disassociateApplicationFleetOperation(),
    ),
  );

/** Deletes the specified application from the specified entitlement. Success means AWS accepted the request. */
export const makeDisassociateApplicationFromEntitlement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      disassociateApplicationFromEntitlementOperation(),
    ),
  );

/** Disassociates the specified fleet from the specified stack. Success means AWS accepted the request. */
export const makeDisassociateFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(disassociateFleetOperation()),
  );

/** Removes license included application(s) association(s) from an image builder instance. Success means AWS accepted the request. */
export const makeDisassociateSoftwareFromImageBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      disassociateSoftwareFromImageBuilderOperation(),
    ),
  );

/** Drains the instance hosting the specified streaming session. The instance stops accepting new sessions while existing sessions continue uninterrupted. Once all sessions end, the instance is reclaimed and replaced. This only applies to multi-session fleets. Success means AWS accepted the request. */
export const makeDrainSessionInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(drainSessionInstanceOperation()),
  );

/** Enables a user in the user pool. After being enabled, users can sign in to WorkSpaces Applications and open applications from the stacks to which they are assigned. Success means AWS accepted the request. */
export const makeEnableUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(enableUserOperation()),
  );

/** Immediately stops the specified streaming session. Success means AWS accepted the request. */
export const makeExpireSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(expireSessionOperation()),
  );

/** Retrieves information about an export image task, including its current state, progress, and any error details. */
export const makeGetExportImageTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(getExportImageTaskOperation()),
  );

/** Retrieves the name of the fleet that is associated with the specified stack. */
export const makeListAssociatedFleets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(listAssociatedFleetsOperation()),
  );

/** Retrieves the name of the stack with which the specified fleet is associated. */
export const makeListAssociatedStacks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(listAssociatedStacksOperation()),
  );

/** Retrieves a list of entitled applications. */
export const makeListEntitledApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(listEntitledApplicationsOperation()),
  );

/** Lists export image tasks, with optional filtering and pagination. Use this operation to monitor the status of multiple export operations. */
export const makeListExportImageTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(listExportImageTasksOperation()),
  );

/** Retrieves a list of all tags for the specified WorkSpaces Applications resource. You can tag WorkSpaces Applications image builders, images, fleets, and stacks. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(listTagsForResourceOperation()),
  );

/** Starts an app block builder. */
export const makeStartAppBlockBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(startAppBlockBuilderOperation()),
  );

/** Starts the specified fleet. Success means AWS accepted the request. */
export const makeStartFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(startFleetOperation()),
  );

/** Starts the specified image builder. */
export const makeStartImageBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(startImageBuilderOperation()),
  );

/** Initiates license included applications deployment to an image builder instance. Success means AWS accepted the request. */
export const makeStartSoftwareDeploymentToImageBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(
      startSoftwareDeploymentToImageBuilderOperation(),
    ),
  );

/** Stops an app block builder. */
export const makeStopAppBlockBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(stopAppBlockBuilderOperation()),
  );

/** Stops the specified fleet. Success means AWS accepted the request. */
export const makeStopFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(stopFleetOperation()),
  );

/** Stops the specified image builder. */
export const makeStopImageBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(stopImageBuilderOperation()),
  );

/** Adds or overwrites one or more tags for the specified WorkSpaces Applications resource. You can tag WorkSpaces Applications image builders, images, fleets, and stacks. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(tagResourceOperation()),
  );

/** Disassociates one or more specified tags from the specified WorkSpaces Applications resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(untagResourceOperation()),
  );

/** Updates an app block builder. */
export const makeUpdateAppBlockBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateAppBlockBuilderOperation()),
  );

/** Updates the specified application. */
export const makeUpdateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateApplicationOperation()),
  );

/** Updates the specified Directory Config object in WorkSpaces Applications. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains. */
export const makeUpdateDirectoryConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateDirectoryConfigOperation()),
  );

/** Updates the specified entitlement. */
export const makeUpdateEntitlement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateEntitlementOperation()),
  );

/** Updates the specified fleet. */
export const makeUpdateFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateFleetOperation()),
  );

/** Updates the specified fields for the specified image builder. The image builder must be in the STOPPED state. */
export const makeUpdateImageBuilder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateImageBuilderOperation()),
  );

/** Adds or updates permissions for the specified private image. Success means AWS accepted the request. */
export const makeUpdateImagePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateImagePermissionsOperation()),
  );

/** Updates the specified fields for the specified stack. */
export const makeUpdateStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateStackOperation()),
  );

/** Updates custom branding that customizes the appearance of the streaming application catalog page. */
export const makeUpdateThemeForStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appStreamService)(updateThemeForStackOperation()),
  );

/** The makeAppStreamClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppStreamClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    batchAssociateUserStack: bindOperation(batchAssociateUserStackOperation()),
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
    describeAppLicenseUsage: bindOperation(describeAppLicenseUsageOperation()),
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
    /** Updates the specified fields for the specified image builder. The image builder must be in the STOPPED state. */
    updateImageBuilder: bindOperation(updateImageBuilderOperation()),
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
    describeImagesPages: bindOperationPages(describeImagesOperationDefinition),
  };
});
