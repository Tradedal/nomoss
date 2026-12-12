import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  ConvertRecoveryPointToSnapshotRequest as Schemas_ConvertRecoveryPointToSnapshotRequest,
  ConvertRecoveryPointToSnapshotResponse as Schemas_ConvertRecoveryPointToSnapshotResponse,
  CreateCustomDomainAssociationRequest as Schemas_CreateCustomDomainAssociationRequest,
  CreateCustomDomainAssociationResponse as Schemas_CreateCustomDomainAssociationResponse,
  CreateEndpointAccessRequest as Schemas_CreateEndpointAccessRequest,
  CreateEndpointAccessResponse as Schemas_CreateEndpointAccessResponse,
  CreateNamespaceRequest as Schemas_CreateNamespaceRequest,
  CreateNamespaceResponse as Schemas_CreateNamespaceResponse,
  CreateReservationRequest as Schemas_CreateReservationRequest,
  CreateReservationResponse as Schemas_CreateReservationResponse,
  CreateScheduledActionRequest as Schemas_CreateScheduledActionRequest,
  CreateScheduledActionResponse as Schemas_CreateScheduledActionResponse,
  CreateSnapshotCopyConfigurationRequest as Schemas_CreateSnapshotCopyConfigurationRequest,
  CreateSnapshotCopyConfigurationResponse as Schemas_CreateSnapshotCopyConfigurationResponse,
  CreateSnapshotRequest as Schemas_CreateSnapshotRequest,
  CreateSnapshotResponse as Schemas_CreateSnapshotResponse,
  CreateUsageLimitRequest as Schemas_CreateUsageLimitRequest,
  CreateUsageLimitResponse as Schemas_CreateUsageLimitResponse,
  CreateWorkgroupRequest as Schemas_CreateWorkgroupRequest,
  CreateWorkgroupResponse as Schemas_CreateWorkgroupResponse,
  DeleteCustomDomainAssociationRequest as Schemas_DeleteCustomDomainAssociationRequest,
  DeleteEndpointAccessRequest as Schemas_DeleteEndpointAccessRequest,
  DeleteEndpointAccessResponse as Schemas_DeleteEndpointAccessResponse,
  DeleteNamespaceRequest as Schemas_DeleteNamespaceRequest,
  DeleteNamespaceResponse as Schemas_DeleteNamespaceResponse,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteScheduledActionRequest as Schemas_DeleteScheduledActionRequest,
  DeleteScheduledActionResponse as Schemas_DeleteScheduledActionResponse,
  DeleteSnapshotCopyConfigurationRequest as Schemas_DeleteSnapshotCopyConfigurationRequest,
  DeleteSnapshotCopyConfigurationResponse as Schemas_DeleteSnapshotCopyConfigurationResponse,
  DeleteSnapshotRequest as Schemas_DeleteSnapshotRequest,
  DeleteSnapshotResponse as Schemas_DeleteSnapshotResponse,
  DeleteUsageLimitRequest as Schemas_DeleteUsageLimitRequest,
  DeleteUsageLimitResponse as Schemas_DeleteUsageLimitResponse,
  DeleteWorkgroupRequest as Schemas_DeleteWorkgroupRequest,
  DeleteWorkgroupResponse as Schemas_DeleteWorkgroupResponse,
  DryRunException as Schemas_DryRunException,
  GetCredentialsRequest as Schemas_GetCredentialsRequest,
  GetCredentialsResponse as Schemas_GetCredentialsResponse,
  GetCustomDomainAssociationRequest as Schemas_GetCustomDomainAssociationRequest,
  GetCustomDomainAssociationResponse as Schemas_GetCustomDomainAssociationResponse,
  GetEndpointAccessRequest as Schemas_GetEndpointAccessRequest,
  GetEndpointAccessResponse as Schemas_GetEndpointAccessResponse,
  GetIdentityCenterAuthTokenRequest as Schemas_GetIdentityCenterAuthTokenRequest,
  GetIdentityCenterAuthTokenResponse as Schemas_GetIdentityCenterAuthTokenResponse,
  GetNamespaceRequest as Schemas_GetNamespaceRequest,
  GetNamespaceResponse as Schemas_GetNamespaceResponse,
  GetRecoveryPointRequest as Schemas_GetRecoveryPointRequest,
  GetRecoveryPointResponse as Schemas_GetRecoveryPointResponse,
  GetReservationOfferingRequest as Schemas_GetReservationOfferingRequest,
  GetReservationOfferingResponse as Schemas_GetReservationOfferingResponse,
  GetReservationRequest as Schemas_GetReservationRequest,
  GetReservationResponse as Schemas_GetReservationResponse,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponse as Schemas_GetResourcePolicyResponse,
  GetScheduledActionRequest as Schemas_GetScheduledActionRequest,
  GetScheduledActionResponse as Schemas_GetScheduledActionResponse,
  GetSnapshotRequest as Schemas_GetSnapshotRequest,
  GetSnapshotResponse as Schemas_GetSnapshotResponse,
  GetTableRestoreStatusRequest as Schemas_GetTableRestoreStatusRequest,
  GetTableRestoreStatusResponse as Schemas_GetTableRestoreStatusResponse,
  GetTrackRequest as Schemas_GetTrackRequest,
  GetTrackResponse as Schemas_GetTrackResponse,
  GetUsageLimitRequest as Schemas_GetUsageLimitRequest,
  GetUsageLimitResponse as Schemas_GetUsageLimitResponse,
  GetWorkgroupRequest as Schemas_GetWorkgroupRequest,
  GetWorkgroupResponse as Schemas_GetWorkgroupResponse,
  InsufficientCapacityException as Schemas_InsufficientCapacityException,
  InternalServerException as Schemas_InternalServerException,
  InvalidPaginationException as Schemas_InvalidPaginationException,
  Ipv6CidrBlockNotFoundException as Schemas_Ipv6CidrBlockNotFoundException,
  ListCustomDomainAssociationsRequest as Schemas_ListCustomDomainAssociationsRequest,
  ListCustomDomainAssociationsResponse as Schemas_ListCustomDomainAssociationsResponse,
  ListEndpointAccessRequest as Schemas_ListEndpointAccessRequest,
  ListEndpointAccessResponse as Schemas_ListEndpointAccessResponse,
  ListManagedWorkgroupsRequest as Schemas_ListManagedWorkgroupsRequest,
  ListManagedWorkgroupsResponse as Schemas_ListManagedWorkgroupsResponse,
  ListNamespacesRequest as Schemas_ListNamespacesRequest,
  ListNamespacesResponse as Schemas_ListNamespacesResponse,
  ListRecoveryPointsRequest as Schemas_ListRecoveryPointsRequest,
  ListRecoveryPointsResponse as Schemas_ListRecoveryPointsResponse,
  ListReservationOfferingsRequest as Schemas_ListReservationOfferingsRequest,
  ListReservationOfferingsResponse as Schemas_ListReservationOfferingsResponse,
  ListReservationsRequest as Schemas_ListReservationsRequest,
  ListReservationsResponse as Schemas_ListReservationsResponse,
  ListScheduledActionsRequest as Schemas_ListScheduledActionsRequest,
  ListScheduledActionsResponse as Schemas_ListScheduledActionsResponse,
  ListSnapshotCopyConfigurationsRequest as Schemas_ListSnapshotCopyConfigurationsRequest,
  ListSnapshotCopyConfigurationsResponse as Schemas_ListSnapshotCopyConfigurationsResponse,
  ListSnapshotsRequest as Schemas_ListSnapshotsRequest,
  ListSnapshotsResponse as Schemas_ListSnapshotsResponse,
  ListTableRestoreStatusRequest as Schemas_ListTableRestoreStatusRequest,
  ListTableRestoreStatusResponse as Schemas_ListTableRestoreStatusResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTracksRequest as Schemas_ListTracksRequest,
  ListTracksResponse as Schemas_ListTracksResponse,
  ListUsageLimitsRequest as Schemas_ListUsageLimitsRequest,
  ListUsageLimitsResponse as Schemas_ListUsageLimitsResponse,
  ListWorkgroupsRequest as Schemas_ListWorkgroupsRequest,
  ListWorkgroupsResponse as Schemas_ListWorkgroupsResponse,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResponse as Schemas_PutResourcePolicyResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RestoreFromRecoveryPointRequest as Schemas_RestoreFromRecoveryPointRequest,
  RestoreFromRecoveryPointResponse as Schemas_RestoreFromRecoveryPointResponse,
  RestoreFromSnapshotRequest as Schemas_RestoreFromSnapshotRequest,
  RestoreFromSnapshotResponse as Schemas_RestoreFromSnapshotResponse,
  RestoreTableFromRecoveryPointRequest as Schemas_RestoreTableFromRecoveryPointRequest,
  RestoreTableFromRecoveryPointResponse as Schemas_RestoreTableFromRecoveryPointResponse,
  RestoreTableFromSnapshotRequest as Schemas_RestoreTableFromSnapshotRequest,
  RestoreTableFromSnapshotResponse as Schemas_RestoreTableFromSnapshotResponse,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCustomDomainAssociationRequest as Schemas_UpdateCustomDomainAssociationRequest,
  UpdateCustomDomainAssociationResponse as Schemas_UpdateCustomDomainAssociationResponse,
  UpdateEndpointAccessRequest as Schemas_UpdateEndpointAccessRequest,
  UpdateEndpointAccessResponse as Schemas_UpdateEndpointAccessResponse,
  UpdateLakehouseConfigurationRequest as Schemas_UpdateLakehouseConfigurationRequest,
  UpdateLakehouseConfigurationResponse as Schemas_UpdateLakehouseConfigurationResponse,
  UpdateNamespaceRequest as Schemas_UpdateNamespaceRequest,
  UpdateNamespaceResponse as Schemas_UpdateNamespaceResponse,
  UpdateScheduledActionRequest as Schemas_UpdateScheduledActionRequest,
  UpdateScheduledActionResponse as Schemas_UpdateScheduledActionResponse,
  UpdateSnapshotCopyConfigurationRequest as Schemas_UpdateSnapshotCopyConfigurationRequest,
  UpdateSnapshotCopyConfigurationResponse as Schemas_UpdateSnapshotCopyConfigurationResponse,
  UpdateSnapshotRequest as Schemas_UpdateSnapshotRequest,
  UpdateSnapshotResponse as Schemas_UpdateSnapshotResponse,
  UpdateUsageLimitRequest as Schemas_UpdateUsageLimitRequest,
  UpdateUsageLimitResponse as Schemas_UpdateUsageLimitResponse,
  UpdateWorkgroupRequest as Schemas_UpdateWorkgroupRequest,
  UpdateWorkgroupResponse as Schemas_UpdateWorkgroupResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const redshiftServerlessService: AwsServiceDefinition = {
  service: "com.amazonaws.redshiftserverless#RedshiftServerless",
  version: "2021-04-21",
  protocol: "awsJson1_1",
  signingName: "redshift-serverless",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://redshift-serverless.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift-serverless.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift-serverless.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift-serverless.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift-serverless.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift-serverless.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://redshift-serverless-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift-serverless-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift-serverless-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift-serverless-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift-serverless-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift-serverless-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://redshift-serverless.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift-serverless.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift-serverless.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift-serverless.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift-serverless.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift-serverless.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://redshift-serverless-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift-serverless-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift-serverless-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift-serverless-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift-serverless-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift-serverless-fips.{region}.api.amazonwebservices.eu",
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

const redshiftServerlessErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const redshiftServerlessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const redshiftServerlessErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const redshiftServerlessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const redshiftServerlessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const redshiftServerlessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const redshiftServerlessErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const redshiftServerlessErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const redshiftServerlessErrorInsufficientCapacityException = {
  name: "InsufficientCapacityException",
  retryable: {},
  schema: Schemas_InsufficientCapacityException,
};

const redshiftServerlessErrorIpv6CidrBlockNotFoundException = {
  name: "Ipv6CidrBlockNotFoundException",
  retryable: null,
  schema: Schemas_Ipv6CidrBlockNotFoundException,
};

const redshiftServerlessErrorDryRunException = {
  name: "DryRunException",
  retryable: null,
  schema: Schemas_DryRunException,
};

const redshiftServerlessErrorInvalidPaginationException = {
  name: "InvalidPaginationException",
  retryable: null,
  schema: Schemas_InvalidPaginationException,
};

const convertRecoveryPointToSnapshotOperation = () =>
  ({
    name: "ConvertRecoveryPointToSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ConvertRecoveryPointToSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ConvertRecoveryPointToSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ConvertRecoveryPointToSnapshotRequest,
    output: Schemas_ConvertRecoveryPointToSnapshotResponse,
    errors: [
      redshiftServerlessErrorTooManyTagsException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorServiceQuotaExceededException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const createCustomDomainAssociationOperation = () =>
  ({
    name: "CreateCustomDomainAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.CreateCustomDomainAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateCustomDomainAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCustomDomainAssociationRequest,
    output: Schemas_CreateCustomDomainAssociationResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const createEndpointAccessOperation = () =>
  ({
    name: "CreateEndpointAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.CreateEndpointAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateEndpointAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEndpointAccessRequest,
    output: Schemas_CreateEndpointAccessResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorServiceQuotaExceededException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const createNamespaceOperation = () =>
  ({
    name: "CreateNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.CreateNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateNamespaceRequest,
    output: Schemas_CreateNamespaceResponse,
    errors: [
      redshiftServerlessErrorTooManyTagsException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const createReservationOperation = () =>
  ({
    name: "CreateReservation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.CreateReservation",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateReservationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateReservationRequest,
    output: Schemas_CreateReservationResponse,
    errors: [
      redshiftServerlessErrorTooManyTagsException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorServiceQuotaExceededException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const createScheduledActionOperation = () =>
  ({
    name: "CreateScheduledAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.CreateScheduledAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateScheduledActionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateScheduledActionRequest,
    output: Schemas_CreateScheduledActionResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const createSnapshotOperation = () =>
  ({
    name: "CreateSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.CreateSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSnapshotRequest,
    output: Schemas_CreateSnapshotResponse,
    errors: [
      redshiftServerlessErrorTooManyTagsException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorServiceQuotaExceededException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const createSnapshotCopyConfigurationOperation = () =>
  ({
    name: "CreateSnapshotCopyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.CreateSnapshotCopyConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSnapshotCopyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSnapshotCopyConfigurationRequest,
    output: Schemas_CreateSnapshotCopyConfigurationResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorServiceQuotaExceededException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const createUsageLimitOperation = () =>
  ({
    name: "CreateUsageLimit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.CreateUsageLimit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateUsageLimitRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateUsageLimitRequest,
    output: Schemas_CreateUsageLimitResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorServiceQuotaExceededException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const createWorkgroupOperation = () =>
  ({
    name: "CreateWorkgroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.CreateWorkgroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWorkgroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWorkgroupRequest,
    output: Schemas_CreateWorkgroupResponse,
    errors: [
      redshiftServerlessErrorInsufficientCapacityException,
      redshiftServerlessErrorIpv6CidrBlockNotFoundException,
      redshiftServerlessErrorTooManyTagsException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteCustomDomainAssociationOperation = () =>
  ({
    name: "DeleteCustomDomainAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.DeleteCustomDomainAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCustomDomainAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCustomDomainAssociationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteEndpointAccessOperation = () =>
  ({
    name: "DeleteEndpointAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.DeleteEndpointAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEndpointAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEndpointAccessRequest,
    output: Schemas_DeleteEndpointAccessResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteNamespaceOperation = () =>
  ({
    name: "DeleteNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.DeleteNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteNamespaceRequest,
    output: Schemas_DeleteNamespaceResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteScheduledActionOperation = () =>
  ({
    name: "DeleteScheduledAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.DeleteScheduledAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteScheduledActionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteScheduledActionRequest,
    output: Schemas_DeleteScheduledActionResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteSnapshotOperation = () =>
  ({
    name: "DeleteSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.DeleteSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSnapshotRequest,
    output: Schemas_DeleteSnapshotResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteSnapshotCopyConfigurationOperation = () =>
  ({
    name: "DeleteSnapshotCopyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.DeleteSnapshotCopyConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteSnapshotCopyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSnapshotCopyConfigurationRequest,
    output: Schemas_DeleteSnapshotCopyConfigurationResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteUsageLimitOperation = () =>
  ({
    name: "DeleteUsageLimit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.DeleteUsageLimit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteUsageLimitRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteUsageLimitRequest,
    output: Schemas_DeleteUsageLimitResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteWorkgroupOperation = () =>
  ({
    name: "DeleteWorkgroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.DeleteWorkgroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWorkgroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWorkgroupRequest,
    output: Schemas_DeleteWorkgroupResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getCredentialsOperation = () =>
  ({
    name: "GetCredentials",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetCredentials",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCredentialsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCredentialsRequest,
    output: Schemas_GetCredentialsResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getCustomDomainAssociationOperation = () =>
  ({
    name: "GetCustomDomainAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetCustomDomainAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCustomDomainAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCustomDomainAssociationRequest,
    output: Schemas_GetCustomDomainAssociationResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getEndpointAccessOperation = () =>
  ({
    name: "GetEndpointAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetEndpointAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetEndpointAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetEndpointAccessRequest,
    output: Schemas_GetEndpointAccessResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getIdentityCenterAuthTokenOperation = () =>
  ({
    name: "GetIdentityCenterAuthToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetIdentityCenterAuthToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetIdentityCenterAuthTokenRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetIdentityCenterAuthTokenRequest,
    output: Schemas_GetIdentityCenterAuthTokenResponse,
    errors: [
      redshiftServerlessErrorDryRunException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getNamespaceOperation = () =>
  ({
    name: "GetNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetNamespaceRequest,
    output: Schemas_GetNamespaceResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getRecoveryPointOperation = () =>
  ({
    name: "GetRecoveryPoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetRecoveryPoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRecoveryPointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRecoveryPointRequest,
    output: Schemas_GetRecoveryPointResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getReservationOperation = () =>
  ({
    name: "GetReservation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetReservation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetReservationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetReservationRequest,
    output: Schemas_GetReservationResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getReservationOfferingOperation = () =>
  ({
    name: "GetReservationOffering",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetReservationOffering",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetReservationOfferingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetReservationOfferingRequest,
    output: Schemas_GetReservationOfferingResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getScheduledActionOperation = () =>
  ({
    name: "GetScheduledAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetScheduledAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetScheduledActionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetScheduledActionRequest,
    output: Schemas_GetScheduledActionResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getSnapshotOperation = () =>
  ({
    name: "GetSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSnapshotRequest,
    output: Schemas_GetSnapshotResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getTableRestoreStatusOperation = () =>
  ({
    name: "GetTableRestoreStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetTableRestoreStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetTableRestoreStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTableRestoreStatusRequest,
    output: Schemas_GetTableRestoreStatusResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
    ],
  }) as const;

const getTrackOperation = () =>
  ({
    name: "GetTrack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetTrack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetTrackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTrackRequest,
    output: Schemas_GetTrackResponse,
    errors: [
      redshiftServerlessErrorDryRunException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getUsageLimitOperation = () =>
  ({
    name: "GetUsageLimit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetUsageLimit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetUsageLimitRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetUsageLimitRequest,
    output: Schemas_GetUsageLimitResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getWorkgroupOperation = () =>
  ({
    name: "GetWorkgroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetWorkgroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetWorkgroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetWorkgroupRequest,
    output: Schemas_GetWorkgroupResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listCustomDomainAssociationsOperation = () =>
  ({
    name: "ListCustomDomainAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListCustomDomainAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListCustomDomainAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCustomDomainAssociationsRequest,
    output: Schemas_ListCustomDomainAssociationsResponse,
    errors: [
      redshiftServerlessErrorInvalidPaginationException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listEndpointAccessOperation = () =>
  ({
    name: "ListEndpointAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListEndpointAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEndpointAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEndpointAccessRequest,
    output: Schemas_ListEndpointAccessResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listManagedWorkgroupsOperation = () =>
  ({
    name: "ListManagedWorkgroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListManagedWorkgroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListManagedWorkgroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListManagedWorkgroupsRequest,
    output: Schemas_ListManagedWorkgroupsResponse,
    errors: [
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listNamespacesOperation = () =>
  ({
    name: "ListNamespaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListNamespaces",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListNamespacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListNamespacesRequest,
    output: Schemas_ListNamespacesResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listRecoveryPointsOperation = () =>
  ({
    name: "ListRecoveryPoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListRecoveryPoints",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRecoveryPointsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRecoveryPointsRequest,
    output: Schemas_ListRecoveryPointsResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listReservationOfferingsOperation = () =>
  ({
    name: "ListReservationOfferings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListReservationOfferings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListReservationOfferingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListReservationOfferingsRequest,
    output: Schemas_ListReservationOfferingsResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listReservationsOperation = () =>
  ({
    name: "ListReservations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListReservations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListReservationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListReservationsRequest,
    output: Schemas_ListReservationsResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listScheduledActionsOperation = () =>
  ({
    name: "ListScheduledActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListScheduledActions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListScheduledActionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListScheduledActionsRequest,
    output: Schemas_ListScheduledActionsResponse,
    errors: [
      redshiftServerlessErrorInvalidPaginationException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listSnapshotCopyConfigurationsOperation = () =>
  ({
    name: "ListSnapshotCopyConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListSnapshotCopyConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSnapshotCopyConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSnapshotCopyConfigurationsRequest,
    output: Schemas_ListSnapshotCopyConfigurationsResponse,
    errors: [
      redshiftServerlessErrorInvalidPaginationException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listSnapshotsOperation = () =>
  ({
    name: "ListSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSnapshotsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSnapshotsRequest,
    output: Schemas_ListSnapshotsResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listTableRestoreStatusOperation = () =>
  ({
    name: "ListTableRestoreStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListTableRestoreStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTableRestoreStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTableRestoreStatusRequest,
    output: Schemas_ListTableRestoreStatusResponse,
    errors: [
      redshiftServerlessErrorInvalidPaginationException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListTagsForResource",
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
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listTracksOperation = () =>
  ({
    name: "ListTracks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListTracks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTracksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTracksRequest,
    output: Schemas_ListTracksResponse,
    errors: [
      redshiftServerlessErrorInvalidPaginationException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listUsageLimitsOperation = () =>
  ({
    name: "ListUsageLimits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListUsageLimits",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListUsageLimitsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListUsageLimitsRequest,
    output: Schemas_ListUsageLimitsResponse,
    errors: [
      redshiftServerlessErrorInvalidPaginationException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listWorkgroupsOperation = () =>
  ({
    name: "ListWorkgroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListWorkgroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkgroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListWorkgroupsRequest,
    output: Schemas_ListWorkgroupsResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorServiceQuotaExceededException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const restoreFromRecoveryPointOperation = () =>
  ({
    name: "RestoreFromRecoveryPoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.RestoreFromRecoveryPoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RestoreFromRecoveryPointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RestoreFromRecoveryPointRequest,
    output: Schemas_RestoreFromRecoveryPointResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const restoreFromSnapshotOperation = () =>
  ({
    name: "RestoreFromSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.RestoreFromSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RestoreFromSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RestoreFromSnapshotRequest,
    output: Schemas_RestoreFromSnapshotResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorServiceQuotaExceededException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const restoreTableFromRecoveryPointOperation = () =>
  ({
    name: "RestoreTableFromRecoveryPoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.RestoreTableFromRecoveryPoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RestoreTableFromRecoveryPointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RestoreTableFromRecoveryPointRequest,
    output: Schemas_RestoreTableFromRecoveryPointResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const restoreTableFromSnapshotOperation = () =>
  ({
    name: "RestoreTableFromSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.RestoreTableFromSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RestoreTableFromSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RestoreTableFromSnapshotRequest,
    output: Schemas_RestoreTableFromSnapshotResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.TagResource",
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
      redshiftServerlessErrorTooManyTagsException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.UntagResource",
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
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const updateCustomDomainAssociationOperation = () =>
  ({
    name: "UpdateCustomDomainAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.UpdateCustomDomainAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateCustomDomainAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateCustomDomainAssociationRequest,
    output: Schemas_UpdateCustomDomainAssociationResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const updateEndpointAccessOperation = () =>
  ({
    name: "UpdateEndpointAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.UpdateEndpointAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateEndpointAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateEndpointAccessRequest,
    output: Schemas_UpdateEndpointAccessResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const updateLakehouseConfigurationOperation = () =>
  ({
    name: "UpdateLakehouseConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.UpdateLakehouseConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateLakehouseConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateLakehouseConfigurationRequest,
    output: Schemas_UpdateLakehouseConfigurationResponse,
    errors: [
      redshiftServerlessErrorDryRunException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const updateNamespaceOperation = () =>
  ({
    name: "UpdateNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.UpdateNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateNamespaceRequest,
    output: Schemas_UpdateNamespaceResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const updateScheduledActionOperation = () =>
  ({
    name: "UpdateScheduledAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.UpdateScheduledAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateScheduledActionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateScheduledActionRequest,
    output: Schemas_UpdateScheduledActionResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const updateSnapshotOperation = () =>
  ({
    name: "UpdateSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.UpdateSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateSnapshotRequest,
    output: Schemas_UpdateSnapshotResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const updateSnapshotCopyConfigurationOperation = () =>
  ({
    name: "UpdateSnapshotCopyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.UpdateSnapshotCopyConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateSnapshotCopyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateSnapshotCopyConfigurationRequest,
    output: Schemas_UpdateSnapshotCopyConfigurationResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const updateUsageLimitOperation = () =>
  ({
    name: "UpdateUsageLimit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.UpdateUsageLimit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateUsageLimitRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateUsageLimitRequest,
    output: Schemas_UpdateUsageLimitResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const updateWorkgroupOperation = () =>
  ({
    name: "UpdateWorkgroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.UpdateWorkgroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateWorkgroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateWorkgroupRequest,
    output: Schemas_UpdateWorkgroupResponse,
    errors: [
      redshiftServerlessErrorInsufficientCapacityException,
      redshiftServerlessErrorIpv6CidrBlockNotFoundException,
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

/** Converts a recovery point to a snapshot. For more information about recovery points and snapshots, see Working with snapshots and recovery points. */
export const makeConvertRecoveryPointToSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      convertRecoveryPointToSnapshotOperation(),
    ),
  );

/** Creates a custom domain association for Amazon Redshift Serverless. */
export const makeCreateCustomDomainAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      createCustomDomainAssociationOperation(),
    ),
  );

/** Creates an Amazon Redshift Serverless managed VPC endpoint. */
export const makeCreateEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      createEndpointAccessOperation(),
    ),
  );

/** Creates a namespace in Amazon Redshift Serverless. */
export const makeCreateNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(createNamespaceOperation()),
  );

/** Creates an Amazon Redshift Serverless reservation, which gives you the option to commit to a specified number of Redshift Processing Units (RPUs) for a year at a discount from Serverless on-demand (OD) rates. */
export const makeCreateReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(createReservationOperation()),
  );

/** Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the CreateSnapshot API operation. */
export const makeCreateScheduledAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      createScheduledActionOperation(),
    ),
  );

/** Creates a snapshot of all databases in a namespace. For more information about snapshots, see Working with snapshots and recovery points. */
export const makeCreateSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(createSnapshotOperation()),
  );

/** Creates a snapshot copy configuration that lets you copy snapshots to another Amazon Web Services Region. */
export const makeCreateSnapshotCopyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      createSnapshotCopyConfigurationOperation(),
    ),
  );

/** Creates a usage limit for a specified Amazon Redshift Serverless usage type. The usage limit is identified by the returned usage limit identifier. */
export const makeCreateUsageLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(createUsageLimitOperation()),
  );

/** Creates an workgroup in Amazon Redshift Serverless. */
export const makeCreateWorkgroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(createWorkgroupOperation()),
  );

/** Deletes a custom domain association for Amazon Redshift Serverless. Success means AWS accepted the request. */
export const makeDeleteCustomDomainAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      deleteCustomDomainAssociationOperation(),
    ),
  );

/** Deletes an Amazon Redshift Serverless managed VPC endpoint. */
export const makeDeleteEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      deleteEndpointAccessOperation(),
    ),
  );

/** Deletes a namespace from Amazon Redshift Serverless. Before you delete the namespace, you can create a final snapshot that has all of the data within the namespace. */
export const makeDeleteNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(deleteNamespaceOperation()),
  );

/** Deletes the specified resource policy. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      deleteResourcePolicyOperation(),
    ),
  );

/** Deletes a scheduled action. */
export const makeDeleteScheduledAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      deleteScheduledActionOperation(),
    ),
  );

/** Deletes a snapshot from Amazon Redshift Serverless. */
export const makeDeleteSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(deleteSnapshotOperation()),
  );

/** Deletes a snapshot copy configuration */
export const makeDeleteSnapshotCopyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      deleteSnapshotCopyConfigurationOperation(),
    ),
  );

/** Deletes a usage limit from Amazon Redshift Serverless. */
export const makeDeleteUsageLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(deleteUsageLimitOperation()),
  );

/** Deletes a workgroup. */
export const makeDeleteWorkgroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(deleteWorkgroupOperation()),
  );

/** Returns a database user name and temporary password with temporary authorization to log in to Amazon Redshift Serverless. */
export const makeGetCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getCredentialsOperation()),
  );

/** Gets information about a specific custom domain association. */
export const makeGetCustomDomainAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      getCustomDomainAssociationOperation(),
    ),
  );

/** Returns information, such as the name, about a VPC endpoint. */
export const makeGetEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getEndpointAccessOperation()),
  );

/** Returns an Identity Center authentication token for accessing Amazon Redshift Serverless workgroups. */
export const makeGetIdentityCenterAuthToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      getIdentityCenterAuthTokenOperation(),
    ),
  );

/** Returns information about a namespace in Amazon Redshift Serverless. */
export const makeGetNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getNamespaceOperation()),
  );

/** Returns information about a recovery point. */
export const makeGetRecoveryPoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getRecoveryPointOperation()),
  );

/** Gets an Amazon Redshift Serverless reservation. A reservation gives you the option to commit to a specified number of Redshift Processing Units (RPUs) for a year at a discount from Serverless on-demand (OD) rates. */
export const makeGetReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getReservationOperation()),
  );

/** Returns the reservation offering. The offering determines the payment schedule for the reservation. */
export const makeGetReservationOffering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      getReservationOfferingOperation(),
    ),
  );

/** Returns a resource policy. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getResourcePolicyOperation()),
  );

/** Returns information about a scheduled action. */
export const makeGetScheduledAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getScheduledActionOperation()),
  );

/** Returns information about a specific snapshot. */
export const makeGetSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getSnapshotOperation()),
  );

/** Returns information about a TableRestoreStatus object. */
export const makeGetTableRestoreStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      getTableRestoreStatusOperation(),
    ),
  );

/** Get the Redshift Serverless version for a specified track. */
export const makeGetTrack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getTrackOperation()),
  );

/** Returns information about a usage limit. */
export const makeGetUsageLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getUsageLimitOperation()),
  );

/** Returns information about a specific workgroup. */
export const makeGetWorkgroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getWorkgroupOperation()),
  );

/** Lists custom domain associations for Amazon Redshift Serverless. This call returns one page. Use listCustomDomainAssociationsPages to read subsequent pages. */
export const makeListCustomDomainAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listCustomDomainAssociationsOperation(),
    ),
  );

/** Returns an array of EndpointAccess objects and relevant information. This call returns one page. Use listEndpointAccessPages to read subsequent pages. */
export const makeListEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listEndpointAccessOperation()),
  );

/** Returns information about a list of specified managed workgroups in your account. This call returns one page. Use listManagedWorkgroupsPages to read subsequent pages. */
export const makeListManagedWorkgroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listManagedWorkgroupsOperation(),
    ),
  );

/** Returns information about a list of specified namespaces. This call returns one page. Use listNamespacesPages to read subsequent pages. */
export const makeListNamespaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listNamespacesOperation()),
  );

/** Returns an array of recovery points. This call returns one page. Use listRecoveryPointsPages to read subsequent pages. */
export const makeListRecoveryPoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listRecoveryPointsOperation()),
  );

/** Returns the current reservation offerings in your account. This call returns one page. Use listReservationOfferingsPages to read subsequent pages. */
export const makeListReservationOfferings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listReservationOfferingsOperation(),
    ),
  );

/** Returns a list of Reservation objects. This call returns one page. Use listReservationsPages to read subsequent pages. */
export const makeListReservations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listReservationsOperation()),
  );

/** Returns a list of scheduled actions. You can use the flags to filter the list of returned scheduled actions. This call returns one page. Use listScheduledActionsPages to read subsequent pages. */
export const makeListScheduledActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listScheduledActionsOperation(),
    ),
  );

/** Returns a list of snapshot copy configurations. This call returns one page. Use listSnapshotCopyConfigurationsPages to read subsequent pages. */
export const makeListSnapshotCopyConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listSnapshotCopyConfigurationsOperation(),
    ),
  );

/** Returns a list of snapshots. This call returns one page. Use listSnapshotsPages to read subsequent pages. */
export const makeListSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listSnapshotsOperation()),
  );

/** Returns information about an array of TableRestoreStatus objects. This call returns one page. Use listTableRestoreStatusPages to read subsequent pages. */
export const makeListTableRestoreStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listTableRestoreStatusOperation(),
    ),
  );

/** Lists the tags assigned to a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listTagsForResourceOperation(),
    ),
  );

/** List the Amazon Redshift Serverless versions. This call returns one page. Use listTracksPages to read subsequent pages. */
export const makeListTracks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listTracksOperation()),
  );

/** Lists all usage limits within Amazon Redshift Serverless. This call returns one page. Use listUsageLimitsPages to read subsequent pages. */
export const makeListUsageLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listUsageLimitsOperation()),
  );

/** Returns information about a list of specified workgroups. This call returns one page. Use listWorkgroupsPages to read subsequent pages. */
export const makeListWorkgroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listWorkgroupsOperation()),
  );

/** Creates or updates a resource policy. Currently, you can use policies to share snapshots across Amazon Web Services accounts. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(putResourcePolicyOperation()),
  );

/** Restore the data from a recovery point. */
export const makeRestoreFromRecoveryPoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      restoreFromRecoveryPointOperation(),
    ),
  );

/** Restores a namespace from a snapshot. */
export const makeRestoreFromSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      restoreFromSnapshotOperation(),
    ),
  );

/** Restores a table from a recovery point to your Amazon Redshift Serverless instance. You can't use this operation to restore tables with interleaved sort keys. */
export const makeRestoreTableFromRecoveryPoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      restoreTableFromRecoveryPointOperation(),
    ),
  );

/** Restores a table from a snapshot to your Amazon Redshift Serverless instance. You can't use this operation to restore tables with interleaved sort keys. */
export const makeRestoreTableFromSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      restoreTableFromSnapshotOperation(),
    ),
  );

/** Assigns one or more tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(tagResourceOperation()),
  );

/** Removes a tag or set of tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(untagResourceOperation()),
  );

/** Updates an Amazon Redshift Serverless certificate associated with a custom domain. */
export const makeUpdateCustomDomainAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      updateCustomDomainAssociationOperation(),
    ),
  );

/** Updates an Amazon Redshift Serverless managed endpoint. */
export const makeUpdateEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      updateEndpointAccessOperation(),
    ),
  );

/** Modifies the lakehouse configuration for a namespace. This operation allows you to manage Amazon Redshift federated permissions and Amazon Web Services IAM Identity Center trusted identity propagation. */
export const makeUpdateLakehouseConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      updateLakehouseConfigurationOperation(),
    ),
  );

/** Updates a namespace with the specified settings. Unless required, you can't update multiple parameters in one request. For example, you must specify both adminUsername and adminUserPassword to update either field, but you can't update both kmsKeyId and logExports in a single request. */
export const makeUpdateNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(updateNamespaceOperation()),
  );

/** Updates a scheduled action. */
export const makeUpdateScheduledAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      updateScheduledActionOperation(),
    ),
  );

/** Updates a snapshot. */
export const makeUpdateSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(updateSnapshotOperation()),
  );

/** Updates a snapshot copy configuration. */
export const makeUpdateSnapshotCopyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      updateSnapshotCopyConfigurationOperation(),
    ),
  );

/** Update a usage limit in Amazon Redshift Serverless. You can't update the usage type or period of a usage limit. */
export const makeUpdateUsageLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(updateUsageLimitOperation()),
  );

/** Updates a workgroup with the specified configuration settings. You can't update multiple parameters in one request. For example, you can update baseCapacity or port in a single request, but you can't update both in the same request. */
export const makeUpdateWorkgroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(updateWorkgroupOperation()),
  );

/** The makeRedshiftServerlessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRedshiftServerlessClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(redshiftServerlessService);
    const bindOperationPages = aws.bindOperationPages(
      redshiftServerlessService,
    );
    const listCustomDomainAssociationsOperationDefinition =
      listCustomDomainAssociationsOperation();
    const listEndpointAccessOperationDefinition = listEndpointAccessOperation();
    const listManagedWorkgroupsOperationDefinition =
      listManagedWorkgroupsOperation();
    const listNamespacesOperationDefinition = listNamespacesOperation();
    const listRecoveryPointsOperationDefinition = listRecoveryPointsOperation();
    const listReservationOfferingsOperationDefinition =
      listReservationOfferingsOperation();
    const listReservationsOperationDefinition = listReservationsOperation();
    const listScheduledActionsOperationDefinition =
      listScheduledActionsOperation();
    const listSnapshotCopyConfigurationsOperationDefinition =
      listSnapshotCopyConfigurationsOperation();
    const listSnapshotsOperationDefinition = listSnapshotsOperation();
    const listTableRestoreStatusOperationDefinition =
      listTableRestoreStatusOperation();
    const listTracksOperationDefinition = listTracksOperation();
    const listUsageLimitsOperationDefinition = listUsageLimitsOperation();
    const listWorkgroupsOperationDefinition = listWorkgroupsOperation();
    return {
      /** Converts a recovery point to a snapshot. For more information about recovery points and snapshots, see Working with snapshots and recovery points. */
      convertRecoveryPointToSnapshot: bindOperation(
        convertRecoveryPointToSnapshotOperation(),
      ),
      /** Creates a custom domain association for Amazon Redshift Serverless. */
      createCustomDomainAssociation: bindOperation(
        createCustomDomainAssociationOperation(),
      ),
      /** Creates an Amazon Redshift Serverless managed VPC endpoint. */
      createEndpointAccess: bindOperation(createEndpointAccessOperation()),
      /** Creates a namespace in Amazon Redshift Serverless. */
      createNamespace: bindOperation(createNamespaceOperation()),
      /** Creates an Amazon Redshift Serverless reservation, which gives you the option to commit to a specified number of Redshift Processing Units (RPUs) for a year at a discount from Serverless on-demand (OD) rates. */
      createReservation: bindOperation(createReservationOperation()),
      /** Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the CreateSnapshot API operation. */
      createScheduledAction: bindOperation(createScheduledActionOperation()),
      /** Creates a snapshot of all databases in a namespace. For more information about snapshots, see Working with snapshots and recovery points. */
      createSnapshot: bindOperation(createSnapshotOperation()),
      /** Creates a snapshot copy configuration that lets you copy snapshots to another Amazon Web Services Region. */
      createSnapshotCopyConfiguration: bindOperation(
        createSnapshotCopyConfigurationOperation(),
      ),
      /** Creates a usage limit for a specified Amazon Redshift Serverless usage type. The usage limit is identified by the returned usage limit identifier. */
      createUsageLimit: bindOperation(createUsageLimitOperation()),
      /** Creates an workgroup in Amazon Redshift Serverless. */
      createWorkgroup: bindOperation(createWorkgroupOperation()),
      /** Deletes a custom domain association for Amazon Redshift Serverless. Success means AWS accepted the request. */
      deleteCustomDomainAssociation: bindOperation(
        deleteCustomDomainAssociationOperation(),
      ),
      /** Deletes an Amazon Redshift Serverless managed VPC endpoint. */
      deleteEndpointAccess: bindOperation(deleteEndpointAccessOperation()),
      /** Deletes a namespace from Amazon Redshift Serverless. Before you delete the namespace, you can create a final snapshot that has all of the data within the namespace. */
      deleteNamespace: bindOperation(deleteNamespaceOperation()),
      /** Deletes the specified resource policy. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a scheduled action. */
      deleteScheduledAction: bindOperation(deleteScheduledActionOperation()),
      /** Deletes a snapshot from Amazon Redshift Serverless. */
      deleteSnapshot: bindOperation(deleteSnapshotOperation()),
      /** Deletes a snapshot copy configuration */
      deleteSnapshotCopyConfiguration: bindOperation(
        deleteSnapshotCopyConfigurationOperation(),
      ),
      /** Deletes a usage limit from Amazon Redshift Serverless. */
      deleteUsageLimit: bindOperation(deleteUsageLimitOperation()),
      /** Deletes a workgroup. */
      deleteWorkgroup: bindOperation(deleteWorkgroupOperation()),
      /** Returns a database user name and temporary password with temporary authorization to log in to Amazon Redshift Serverless. */
      getCredentials: bindOperation(getCredentialsOperation()),
      /** Gets information about a specific custom domain association. */
      getCustomDomainAssociation: bindOperation(
        getCustomDomainAssociationOperation(),
      ),
      /** Returns information, such as the name, about a VPC endpoint. */
      getEndpointAccess: bindOperation(getEndpointAccessOperation()),
      /** Returns an Identity Center authentication token for accessing Amazon Redshift Serverless workgroups. */
      getIdentityCenterAuthToken: bindOperation(
        getIdentityCenterAuthTokenOperation(),
      ),
      /** Returns information about a namespace in Amazon Redshift Serverless. */
      getNamespace: bindOperation(getNamespaceOperation()),
      /** Returns information about a recovery point. */
      getRecoveryPoint: bindOperation(getRecoveryPointOperation()),
      /** Gets an Amazon Redshift Serverless reservation. A reservation gives you the option to commit to a specified number of Redshift Processing Units (RPUs) for a year at a discount from Serverless on-demand (OD) rates. */
      getReservation: bindOperation(getReservationOperation()),
      /** Returns the reservation offering. The offering determines the payment schedule for the reservation. */
      getReservationOffering: bindOperation(getReservationOfferingOperation()),
      /** Returns a resource policy. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Returns information about a scheduled action. */
      getScheduledAction: bindOperation(getScheduledActionOperation()),
      /** Returns information about a specific snapshot. */
      getSnapshot: bindOperation(getSnapshotOperation()),
      /** Returns information about a TableRestoreStatus object. */
      getTableRestoreStatus: bindOperation(getTableRestoreStatusOperation()),
      /** Get the Redshift Serverless version for a specified track. */
      getTrack: bindOperation(getTrackOperation()),
      /** Returns information about a usage limit. */
      getUsageLimit: bindOperation(getUsageLimitOperation()),
      /** Returns information about a specific workgroup. */
      getWorkgroup: bindOperation(getWorkgroupOperation()),
      /** Lists custom domain associations for Amazon Redshift Serverless. This call returns one page. Use listCustomDomainAssociationsPages to read subsequent pages. */
      listCustomDomainAssociations: bindOperation(
        listCustomDomainAssociationsOperationDefinition,
      ),
      /** Returns an array of EndpointAccess objects and relevant information. This call returns one page. Use listEndpointAccessPages to read subsequent pages. */
      listEndpointAccess: bindOperation(listEndpointAccessOperationDefinition),
      /** Returns information about a list of specified managed workgroups in your account. This call returns one page. Use listManagedWorkgroupsPages to read subsequent pages. */
      listManagedWorkgroups: bindOperation(
        listManagedWorkgroupsOperationDefinition,
      ),
      /** Returns information about a list of specified namespaces. This call returns one page. Use listNamespacesPages to read subsequent pages. */
      listNamespaces: bindOperation(listNamespacesOperationDefinition),
      /** Returns an array of recovery points. This call returns one page. Use listRecoveryPointsPages to read subsequent pages. */
      listRecoveryPoints: bindOperation(listRecoveryPointsOperationDefinition),
      /** Returns the current reservation offerings in your account. This call returns one page. Use listReservationOfferingsPages to read subsequent pages. */
      listReservationOfferings: bindOperation(
        listReservationOfferingsOperationDefinition,
      ),
      /** Returns a list of Reservation objects. This call returns one page. Use listReservationsPages to read subsequent pages. */
      listReservations: bindOperation(listReservationsOperationDefinition),
      /** Returns a list of scheduled actions. You can use the flags to filter the list of returned scheduled actions. This call returns one page. Use listScheduledActionsPages to read subsequent pages. */
      listScheduledActions: bindOperation(
        listScheduledActionsOperationDefinition,
      ),
      /** Returns a list of snapshot copy configurations. This call returns one page. Use listSnapshotCopyConfigurationsPages to read subsequent pages. */
      listSnapshotCopyConfigurations: bindOperation(
        listSnapshotCopyConfigurationsOperationDefinition,
      ),
      /** Returns a list of snapshots. This call returns one page. Use listSnapshotsPages to read subsequent pages. */
      listSnapshots: bindOperation(listSnapshotsOperationDefinition),
      /** Returns information about an array of TableRestoreStatus objects. This call returns one page. Use listTableRestoreStatusPages to read subsequent pages. */
      listTableRestoreStatus: bindOperation(
        listTableRestoreStatusOperationDefinition,
      ),
      /** Lists the tags assigned to a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** List the Amazon Redshift Serverless versions. This call returns one page. Use listTracksPages to read subsequent pages. */
      listTracks: bindOperation(listTracksOperationDefinition),
      /** Lists all usage limits within Amazon Redshift Serverless. This call returns one page. Use listUsageLimitsPages to read subsequent pages. */
      listUsageLimits: bindOperation(listUsageLimitsOperationDefinition),
      /** Returns information about a list of specified workgroups. This call returns one page. Use listWorkgroupsPages to read subsequent pages. */
      listWorkgroups: bindOperation(listWorkgroupsOperationDefinition),
      /** Creates or updates a resource policy. Currently, you can use policies to share snapshots across Amazon Web Services accounts. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Restore the data from a recovery point. */
      restoreFromRecoveryPoint: bindOperation(
        restoreFromRecoveryPointOperation(),
      ),
      /** Restores a namespace from a snapshot. */
      restoreFromSnapshot: bindOperation(restoreFromSnapshotOperation()),
      /** Restores a table from a recovery point to your Amazon Redshift Serverless instance. You can't use this operation to restore tables with interleaved sort keys. */
      restoreTableFromRecoveryPoint: bindOperation(
        restoreTableFromRecoveryPointOperation(),
      ),
      /** Restores a table from a snapshot to your Amazon Redshift Serverless instance. You can't use this operation to restore tables with interleaved sort keys. */
      restoreTableFromSnapshot: bindOperation(
        restoreTableFromSnapshotOperation(),
      ),
      /** Assigns one or more tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag or set of tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an Amazon Redshift Serverless certificate associated with a custom domain. */
      updateCustomDomainAssociation: bindOperation(
        updateCustomDomainAssociationOperation(),
      ),
      /** Updates an Amazon Redshift Serverless managed endpoint. */
      updateEndpointAccess: bindOperation(updateEndpointAccessOperation()),
      /** Modifies the lakehouse configuration for a namespace. This operation allows you to manage Amazon Redshift federated permissions and Amazon Web Services IAM Identity Center trusted identity propagation. */
      updateLakehouseConfiguration: bindOperation(
        updateLakehouseConfigurationOperation(),
      ),
      /** Updates a namespace with the specified settings. Unless required, you can't update multiple parameters in one request. For example, you must specify both adminUsername and adminUserPassword to update either field, but you can't update both kmsKeyId and logExports in a single request. */
      updateNamespace: bindOperation(updateNamespaceOperation()),
      /** Updates a scheduled action. */
      updateScheduledAction: bindOperation(updateScheduledActionOperation()),
      /** Updates a snapshot. */
      updateSnapshot: bindOperation(updateSnapshotOperation()),
      /** Updates a snapshot copy configuration. */
      updateSnapshotCopyConfiguration: bindOperation(
        updateSnapshotCopyConfigurationOperation(),
      ),
      /** Update a usage limit in Amazon Redshift Serverless. You can't update the usage type or period of a usage limit. */
      updateUsageLimit: bindOperation(updateUsageLimitOperation()),
      /** Updates a workgroup with the specified configuration settings. You can't update multiple parameters in one request. For example, you can update baseCapacity or port in a single request, but you can't update both in the same request. */
      updateWorkgroup: bindOperation(updateWorkgroupOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomDomainAssociationsPages: bindOperationPages(
        listCustomDomainAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEndpointAccessPages: bindOperationPages(
        listEndpointAccessOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedWorkgroupsPages: bindOperationPages(
        listManagedWorkgroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNamespacesPages: bindOperationPages(
        listNamespacesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecoveryPointsPages: bindOperationPages(
        listRecoveryPointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReservationOfferingsPages: bindOperationPages(
        listReservationOfferingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReservationsPages: bindOperationPages(
        listReservationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScheduledActionsPages: bindOperationPages(
        listScheduledActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSnapshotCopyConfigurationsPages: bindOperationPages(
        listSnapshotCopyConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSnapshotsPages: bindOperationPages(listSnapshotsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTableRestoreStatusPages: bindOperationPages(
        listTableRestoreStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTracksPages: bindOperationPages(listTracksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsageLimitsPages: bindOperationPages(
        listUsageLimitsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkgroupsPages: bindOperationPages(
        listWorkgroupsOperationDefinition,
      ),
    };
  },
);
