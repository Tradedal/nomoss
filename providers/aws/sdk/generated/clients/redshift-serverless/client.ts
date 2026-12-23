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
  ConflictException,
  ConvertRecoveryPointToSnapshotRequest,
  ConvertRecoveryPointToSnapshotResponse,
  CreateCustomDomainAssociationRequest,
  CreateCustomDomainAssociationResponse,
  CreateEndpointAccessRequest,
  CreateEndpointAccessResponse,
  CreateNamespaceRequest,
  CreateNamespaceResponse,
  CreateReservationRequest,
  CreateReservationResponse,
  CreateRoleAssociationRequest,
  CreateRoleAssociationResponse,
  CreateScheduledActionRequest,
  CreateScheduledActionResponse,
  CreateSnapshotCopyConfigurationRequest,
  CreateSnapshotCopyConfigurationResponse,
  CreateSnapshotRequest,
  CreateSnapshotResponse,
  CreateUsageLimitRequest,
  CreateUsageLimitResponse,
  CreateWorkgroupRequest,
  CreateWorkgroupResponse,
  DeleteCustomDomainAssociationRequest,
  DeleteEndpointAccessRequest,
  DeleteEndpointAccessResponse,
  DeleteNamespaceRequest,
  DeleteNamespaceResponse,
  DeleteResourcePolicyRequest,
  DeleteRoleAssociationRequest,
  DeleteRoleAssociationResponse,
  DeleteScheduledActionRequest,
  DeleteScheduledActionResponse,
  DeleteSnapshotCopyConfigurationRequest,
  DeleteSnapshotCopyConfigurationResponse,
  DeleteSnapshotRequest,
  DeleteSnapshotResponse,
  DeleteUsageLimitRequest,
  DeleteUsageLimitResponse,
  DeleteWorkgroupRequest,
  DeleteWorkgroupResponse,
  DryRunException,
  GetCredentialsRequest,
  GetCredentialsResponse,
  GetCustomDomainAssociationRequest,
  GetCustomDomainAssociationResponse,
  GetEndpointAccessRequest,
  GetEndpointAccessResponse,
  GetExpressConfigurationRequest,
  GetExpressConfigurationResponse,
  GetIdentityCenterAuthTokenRequest,
  GetIdentityCenterAuthTokenResponse,
  GetNamespaceRequest,
  GetNamespaceResponse,
  GetRecoveryPointRequest,
  GetRecoveryPointResponse,
  GetReservationOfferingRequest,
  GetReservationOfferingResponse,
  GetReservationRequest,
  GetReservationResponse,
  GetResourcePolicyRequest,
  GetResourcePolicyResponse,
  GetScheduledActionRequest,
  GetScheduledActionResponse,
  GetSnapshotRequest,
  GetSnapshotResponse,
  GetTableRestoreStatusRequest,
  GetTableRestoreStatusResponse,
  GetTrackRequest,
  GetTrackResponse,
  GetUsageLimitRequest,
  GetUsageLimitResponse,
  GetWorkgroupRequest,
  GetWorkgroupResponse,
  InsufficientCapacityException,
  InternalServerException,
  InvalidPaginationException,
  Ipv6CidrBlockNotFoundException,
  ListCustomDomainAssociationsRequest,
  ListCustomDomainAssociationsResponse,
  ListEndpointAccessRequest,
  ListEndpointAccessResponse,
  ListManagedWorkgroupsRequest,
  ListManagedWorkgroupsResponse,
  ListNamespacesRequest,
  ListNamespacesResponse,
  ListRecoveryPointsRequest,
  ListRecoveryPointsResponse,
  ListReservationOfferingsRequest,
  ListReservationOfferingsResponse,
  ListReservationsRequest,
  ListReservationsResponse,
  ListRoleAssociationsRequest,
  ListRoleAssociationsResponse,
  ListScheduledActionsRequest,
  ListScheduledActionsResponse,
  ListSnapshotCopyConfigurationsRequest,
  ListSnapshotCopyConfigurationsResponse,
  ListSnapshotsRequest,
  ListSnapshotsResponse,
  ListTableRestoreStatusRequest,
  ListTableRestoreStatusResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTracksRequest,
  ListTracksResponse,
  ListUsageLimitsRequest,
  ListUsageLimitsResponse,
  ListWorkgroupsRequest,
  ListWorkgroupsResponse,
  PutResourcePolicyRequest,
  PutResourcePolicyResponse,
  ResourceNotFoundException,
  RestoreFromRecoveryPointRequest,
  RestoreFromRecoveryPointResponse,
  RestoreFromSnapshotRequest,
  RestoreFromSnapshotResponse,
  RestoreTableFromRecoveryPointRequest,
  RestoreTableFromRecoveryPointResponse,
  RestoreTableFromSnapshotRequest,
  RestoreTableFromSnapshotResponse,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  TooManyTagsException,
  UntagResourceRequest,
  UpdateCustomDomainAssociationRequest,
  UpdateCustomDomainAssociationResponse,
  UpdateEndpointAccessRequest,
  UpdateEndpointAccessResponse,
  UpdateExpressConfigurationRequest,
  UpdateExpressConfigurationResponse,
  UpdateLakehouseConfigurationRequest,
  UpdateLakehouseConfigurationResponse,
  UpdateNamespaceRequest,
  UpdateNamespaceResponse,
  UpdateScheduledActionRequest,
  UpdateScheduledActionResponse,
  UpdateSnapshotCopyConfigurationRequest,
  UpdateSnapshotCopyConfigurationResponse,
  UpdateSnapshotRequest,
  UpdateSnapshotResponse,
  UpdateUsageLimitRequest,
  UpdateUsageLimitResponse,
  UpdateWorkgroupRequest,
  UpdateWorkgroupResponse,
  ValidationException,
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
  schema: TooManyTagsException,
};

const redshiftServerlessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const redshiftServerlessErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const redshiftServerlessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const redshiftServerlessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const redshiftServerlessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const redshiftServerlessErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const redshiftServerlessErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: ThrottlingException,
};

const redshiftServerlessErrorInsufficientCapacityException = {
  name: "InsufficientCapacityException",
  retryable: {},
  schema: InsufficientCapacityException,
};

const redshiftServerlessErrorIpv6CidrBlockNotFoundException = {
  name: "Ipv6CidrBlockNotFoundException",
  retryable: null,
  schema: Ipv6CidrBlockNotFoundException,
};

const redshiftServerlessErrorDryRunException = {
  name: "DryRunException",
  retryable: null,
  schema: DryRunException,
};

const redshiftServerlessErrorInvalidPaginationException = {
  name: "InvalidPaginationException",
  retryable: null,
  schema: InvalidPaginationException,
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
      payload: ConvertRecoveryPointToSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ConvertRecoveryPointToSnapshotRequest,
    output: ConvertRecoveryPointToSnapshotResponse,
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
      payload: CreateCustomDomainAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCustomDomainAssociationRequest,
    output: CreateCustomDomainAssociationResponse,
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
      payload: CreateEndpointAccessRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateEndpointAccessRequest,
    output: CreateEndpointAccessResponse,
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
      payload: CreateNamespaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateNamespaceRequest,
    output: CreateNamespaceResponse,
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
      payload: CreateReservationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateReservationRequest,
    output: CreateReservationResponse,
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

const createRoleAssociationOperation = () =>
  ({
    name: "CreateRoleAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.CreateRoleAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateRoleAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateRoleAssociationRequest,
    output: CreateRoleAssociationResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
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
      payload: CreateScheduledActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateScheduledActionRequest,
    output: CreateScheduledActionResponse,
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
      payload: CreateSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSnapshotRequest,
    output: CreateSnapshotResponse,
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
      payload: CreateSnapshotCopyConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSnapshotCopyConfigurationRequest,
    output: CreateSnapshotCopyConfigurationResponse,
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
      payload: CreateUsageLimitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateUsageLimitRequest,
    output: CreateUsageLimitResponse,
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
      payload: CreateWorkgroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateWorkgroupRequest,
    output: CreateWorkgroupResponse,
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
      payload: DeleteCustomDomainAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCustomDomainAssociationRequest,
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
      payload: DeleteEndpointAccessRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteEndpointAccessRequest,
    output: DeleteEndpointAccessResponse,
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
      payload: DeleteNamespaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteNamespaceRequest,
    output: DeleteNamespaceResponse,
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
      payload: DeleteResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteResourcePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteRoleAssociationOperation = () =>
  ({
    name: "DeleteRoleAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.DeleteRoleAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteRoleAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRoleAssociationRequest,
    output: DeleteRoleAssociationResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorThrottlingException,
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
      payload: DeleteScheduledActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteScheduledActionRequest,
    output: DeleteScheduledActionResponse,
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
      payload: DeleteSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSnapshotRequest,
    output: DeleteSnapshotResponse,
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
      payload: DeleteSnapshotCopyConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSnapshotCopyConfigurationRequest,
    output: DeleteSnapshotCopyConfigurationResponse,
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
      payload: DeleteUsageLimitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteUsageLimitRequest,
    output: DeleteUsageLimitResponse,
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
      payload: DeleteWorkgroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteWorkgroupRequest,
    output: DeleteWorkgroupResponse,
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
      payload: GetCredentialsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCredentialsRequest,
    output: GetCredentialsResponse,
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
      payload: GetCustomDomainAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCustomDomainAssociationRequest,
    output: GetCustomDomainAssociationResponse,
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
      payload: GetEndpointAccessRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetEndpointAccessRequest,
    output: GetEndpointAccessResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const getExpressConfigurationOperation = () =>
  ({
    name: "GetExpressConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.GetExpressConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetExpressConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetExpressConfigurationRequest,
    output: GetExpressConfigurationResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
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
      payload: GetIdentityCenterAuthTokenRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetIdentityCenterAuthTokenRequest,
    output: GetIdentityCenterAuthTokenResponse,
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
      payload: GetNamespaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetNamespaceRequest,
    output: GetNamespaceResponse,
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
      payload: GetRecoveryPointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRecoveryPointRequest,
    output: GetRecoveryPointResponse,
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
      payload: GetReservationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetReservationRequest,
    output: GetReservationResponse,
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
      payload: GetReservationOfferingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetReservationOfferingRequest,
    output: GetReservationOfferingResponse,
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
      payload: GetResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponse,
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
      payload: GetScheduledActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetScheduledActionRequest,
    output: GetScheduledActionResponse,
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
      payload: GetSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSnapshotRequest,
    output: GetSnapshotResponse,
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
      payload: GetTableRestoreStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTableRestoreStatusRequest,
    output: GetTableRestoreStatusResponse,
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
      payload: GetTrackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTrackRequest,
    output: GetTrackResponse,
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
      payload: GetUsageLimitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetUsageLimitRequest,
    output: GetUsageLimitResponse,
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
      payload: GetWorkgroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetWorkgroupRequest,
    output: GetWorkgroupResponse,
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
      payload: ListCustomDomainAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCustomDomainAssociationsRequest,
    output: ListCustomDomainAssociationsResponse,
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
      payload: ListEndpointAccessRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEndpointAccessRequest,
    output: ListEndpointAccessResponse,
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
      payload: ListManagedWorkgroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListManagedWorkgroupsRequest,
    output: ListManagedWorkgroupsResponse,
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
      payload: ListNamespacesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListNamespacesRequest,
    output: ListNamespacesResponse,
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
      payload: ListRecoveryPointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRecoveryPointsRequest,
    output: ListRecoveryPointsResponse,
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
      payload: ListReservationOfferingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListReservationOfferingsRequest,
    output: ListReservationOfferingsResponse,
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
      payload: ListReservationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListReservationsRequest,
    output: ListReservationsResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorThrottlingException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const listRoleAssociationsOperation = () =>
  ({
    name: "ListRoleAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.ListRoleAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListRoleAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRoleAssociationsRequest,
    output: ListRoleAssociationsResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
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
      payload: ListScheduledActionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListScheduledActionsRequest,
    output: ListScheduledActionsResponse,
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
      payload: ListSnapshotCopyConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSnapshotCopyConfigurationsRequest,
    output: ListSnapshotCopyConfigurationsResponse,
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
      payload: ListSnapshotsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSnapshotsRequest,
    output: ListSnapshotsResponse,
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
      payload: ListTableRestoreStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTableRestoreStatusRequest,
    output: ListTableRestoreStatusResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ListTracksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTracksRequest,
    output: ListTracksResponse,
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
      payload: ListUsageLimitsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListUsageLimitsRequest,
    output: ListUsageLimitsResponse,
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
      payload: ListWorkgroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListWorkgroupsRequest,
    output: ListWorkgroupsResponse,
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
      payload: PutResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutResourcePolicyRequest,
    output: PutResourcePolicyResponse,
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
      payload: RestoreFromRecoveryPointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RestoreFromRecoveryPointRequest,
    output: RestoreFromRecoveryPointResponse,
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
      payload: RestoreFromSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RestoreFromSnapshotRequest,
    output: RestoreFromSnapshotResponse,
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
      payload: RestoreTableFromRecoveryPointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RestoreTableFromRecoveryPointRequest,
    output: RestoreTableFromRecoveryPointResponse,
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
      payload: RestoreTableFromSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RestoreTableFromSnapshotRequest,
    output: RestoreTableFromSnapshotResponse,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateCustomDomainAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCustomDomainAssociationRequest,
    output: UpdateCustomDomainAssociationResponse,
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
      payload: UpdateEndpointAccessRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateEndpointAccessRequest,
    output: UpdateEndpointAccessResponse,
    errors: [
      redshiftServerlessErrorValidationException,
      redshiftServerlessErrorAccessDeniedException,
      redshiftServerlessErrorResourceNotFoundException,
      redshiftServerlessErrorConflictException,
      redshiftServerlessErrorInternalServerException,
    ],
  }) as const;

const updateExpressConfigurationOperation = () =>
  ({
    name: "UpdateExpressConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftServerless.UpdateExpressConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateExpressConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateExpressConfigurationRequest,
    output: UpdateExpressConfigurationResponse,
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
      payload: UpdateLakehouseConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateLakehouseConfigurationRequest,
    output: UpdateLakehouseConfigurationResponse,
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
      payload: UpdateNamespaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateNamespaceRequest,
    output: UpdateNamespaceResponse,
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
      payload: UpdateScheduledActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateScheduledActionRequest,
    output: UpdateScheduledActionResponse,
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
      payload: UpdateSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSnapshotRequest,
    output: UpdateSnapshotResponse,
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
      payload: UpdateSnapshotCopyConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSnapshotCopyConfigurationRequest,
    output: UpdateSnapshotCopyConfigurationResponse,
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
      payload: UpdateUsageLimitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateUsageLimitRequest,
    output: UpdateUsageLimitResponse,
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
      payload: UpdateWorkgroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateWorkgroupRequest,
    output: UpdateWorkgroupResponse,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      convertRecoveryPointToSnapshotOperation(),
    ),
  );

/** Creates a custom domain association for Amazon Redshift Serverless. */
export const makeCreateCustomDomainAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      createCustomDomainAssociationOperation(),
    ),
  );

/** Creates an Amazon Redshift Serverless managed VPC endpoint. */
export const makeCreateEndpointAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      createEndpointAccessOperation(),
    ),
  );

/** Creates a namespace in Amazon Redshift Serverless. */
export const makeCreateNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(createNamespaceOperation()),
  );

/** Creates an Amazon Redshift Serverless reservation, which gives you the option to commit to a specified number of Redshift Processing Units (RPUs) for a year at a discount from Serverless on-demand (OD) rates. */
export const makeCreateReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(createReservationOperation()),
  );

/** Associates an IAM principal with an Amazon Redshift system-defined role on Amazon Redshift Serverless with express configuration. When the principal connects to the regional endpoint, its database user gets the associated system-defined role for monitoring, operational, or administrative tasks. A role association doesn't give access to your data. You must also have separate permissions to obtain credentials and connect to the regional endpoint. To associate multiple principals or role types, submit a separate request for each association. You can associate up to 10 principals with each role type. */
export const makeCreateRoleAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      createRoleAssociationOperation(),
    ),
  );

/** Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the CreateSnapshot API operation. */
export const makeCreateScheduledAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      createScheduledActionOperation(),
    ),
  );

/** Creates a snapshot of all databases in a namespace. For more information about snapshots, see Working with snapshots and recovery points. */
export const makeCreateSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(createSnapshotOperation()),
  );

/** Creates a snapshot copy configuration that lets you copy snapshots to another Amazon Web Services Region. */
export const makeCreateSnapshotCopyConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      createSnapshotCopyConfigurationOperation(),
    ),
  );

/** Creates a usage limit for a specified Amazon Redshift Serverless usage type. The usage limit is identified by the returned usage limit identifier. */
export const makeCreateUsageLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(createUsageLimitOperation()),
  );

/** Creates an workgroup in Amazon Redshift Serverless. */
export const makeCreateWorkgroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(createWorkgroupOperation()),
  );

/** Deletes a custom domain association for Amazon Redshift Serverless. Success means AWS accepted the request. */
export const makeDeleteCustomDomainAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      deleteCustomDomainAssociationOperation(),
    ),
  );

/** Deletes an Amazon Redshift Serverless managed VPC endpoint. */
export const makeDeleteEndpointAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      deleteEndpointAccessOperation(),
    ),
  );

/** Deletes a namespace from Amazon Redshift Serverless. Before you delete the namespace, you can create a final snapshot that has all of the data within the namespace. */
export const makeDeleteNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(deleteNamespaceOperation()),
  );

/** Deletes the specified resource policy. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      deleteResourcePolicyOperation(),
    ),
  );

/** Removes the association, if it exists, between an IAM principal and an Amazon Redshift system-defined role on Amazon Redshift Serverless with express configuration. This operation is idempotent. If the association doesn't exist, the request still succeeds. */
export const makeDeleteRoleAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      deleteRoleAssociationOperation(),
    ),
  );

/** Deletes a scheduled action. */
export const makeDeleteScheduledAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      deleteScheduledActionOperation(),
    ),
  );

/** Deletes a snapshot from Amazon Redshift Serverless. */
export const makeDeleteSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(deleteSnapshotOperation()),
  );

/** Deletes a snapshot copy configuration */
export const makeDeleteSnapshotCopyConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      deleteSnapshotCopyConfigurationOperation(),
    ),
  );

/** Deletes a usage limit from Amazon Redshift Serverless. */
export const makeDeleteUsageLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(deleteUsageLimitOperation()),
  );

/** Deletes a workgroup. */
export const makeDeleteWorkgroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(deleteWorkgroupOperation()),
  );

/** Returns a database user name and temporary password with temporary authorization to log in to Amazon Redshift Serverless. */
export const makeGetCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getCredentialsOperation()),
  );

/** Gets information about a specific custom domain association. */
export const makeGetCustomDomainAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      getCustomDomainAssociationOperation(),
    ),
  );

/** Returns information, such as the name, about a VPC endpoint. */
export const makeGetEndpointAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getEndpointAccessOperation()),
  );

/** Returns the configuration of Amazon Redshift Serverless with express configuration. The first call in an Amazon Web Services account and Amazon Web Services Region activates Amazon Redshift Serverless with express configuration in that Region. To use this operation, you must have the redshift-serverless:GetExpressConfiguration permission, and the iam:CreateServiceLinkedRole permission if the account doesn't already have the Amazon Redshift service-linked role. */
export const makeGetExpressConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      getExpressConfigurationOperation(),
    ),
  );

/** Returns an Identity Center authentication token for accessing Amazon Redshift Serverless workgroups. */
export const makeGetIdentityCenterAuthToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      getIdentityCenterAuthTokenOperation(),
    ),
  );

/** Returns information about a namespace in Amazon Redshift Serverless. */
export const makeGetNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getNamespaceOperation()),
  );

/** Returns information about a recovery point. */
export const makeGetRecoveryPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getRecoveryPointOperation()),
  );

/** Gets an Amazon Redshift Serverless reservation. A reservation gives you the option to commit to a specified number of Redshift Processing Units (RPUs) for a year at a discount from Serverless on-demand (OD) rates. */
export const makeGetReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getReservationOperation()),
  );

/** Returns the reservation offering. The offering determines the payment schedule for the reservation. */
export const makeGetReservationOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      getReservationOfferingOperation(),
    ),
  );

/** Returns a resource policy. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getResourcePolicyOperation()),
  );

/** Returns information about a scheduled action. */
export const makeGetScheduledAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getScheduledActionOperation()),
  );

/** Returns information about a specific snapshot. */
export const makeGetSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getSnapshotOperation()),
  );

/** Returns information about a TableRestoreStatus object. */
export const makeGetTableRestoreStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      getTableRestoreStatusOperation(),
    ),
  );

/** Get the Redshift Serverless version for a specified track. */
export const makeGetTrack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getTrackOperation()),
  );

/** Returns information about a usage limit. */
export const makeGetUsageLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getUsageLimitOperation()),
  );

/** Returns information about a specific workgroup. */
export const makeGetWorkgroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(getWorkgroupOperation()),
  );

/** Lists custom domain associations for Amazon Redshift Serverless. This call returns one page. Use listCustomDomainAssociationsPages to read subsequent pages. */
export const makeListCustomDomainAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listCustomDomainAssociationsOperation(),
    ),
  );

/** Returns an array of EndpointAccess objects and relevant information. This call returns one page. Use listEndpointAccessPages to read subsequent pages. */
export const makeListEndpointAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listEndpointAccessOperation()),
  );

/** Returns information about a list of specified managed workgroups in your account. This call returns one page. Use listManagedWorkgroupsPages to read subsequent pages. */
export const makeListManagedWorkgroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listManagedWorkgroupsOperation(),
    ),
  );

/** Returns information about a list of specified namespaces. This call returns one page. Use listNamespacesPages to read subsequent pages. */
export const makeListNamespaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listNamespacesOperation()),
  );

/** Returns an array of recovery points. This call returns one page. Use listRecoveryPointsPages to read subsequent pages. */
export const makeListRecoveryPoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listRecoveryPointsOperation()),
  );

/** Returns the current reservation offerings in your account. This call returns one page. Use listReservationOfferingsPages to read subsequent pages. */
export const makeListReservationOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listReservationOfferingsOperation(),
    ),
  );

/** Returns a list of Reservation objects. This call returns one page. Use listReservationsPages to read subsequent pages. */
export const makeListReservations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listReservationsOperation()),
  );

/** Returns the role associations on Amazon Redshift Serverless with express configuration, grouped by role type. The response isn't paginated: it contains at most five role types with up to 10 principals each. */
export const makeListRoleAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listRoleAssociationsOperation(),
    ),
  );

/** Returns a list of scheduled actions. You can use the flags to filter the list of returned scheduled actions. This call returns one page. Use listScheduledActionsPages to read subsequent pages. */
export const makeListScheduledActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listScheduledActionsOperation(),
    ),
  );

/** Returns a list of snapshot copy configurations. This call returns one page. Use listSnapshotCopyConfigurationsPages to read subsequent pages. */
export const makeListSnapshotCopyConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listSnapshotCopyConfigurationsOperation(),
    ),
  );

/** Returns a list of snapshots. This call returns one page. Use listSnapshotsPages to read subsequent pages. */
export const makeListSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listSnapshotsOperation()),
  );

/** Returns information about an array of TableRestoreStatus objects. This call returns one page. Use listTableRestoreStatusPages to read subsequent pages. */
export const makeListTableRestoreStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listTableRestoreStatusOperation(),
    ),
  );

/** Lists the tags assigned to a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      listTagsForResourceOperation(),
    ),
  );

/** List the Amazon Redshift Serverless versions. This call returns one page. Use listTracksPages to read subsequent pages. */
export const makeListTracks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listTracksOperation()),
  );

/** Lists all usage limits within Amazon Redshift Serverless. This call returns one page. Use listUsageLimitsPages to read subsequent pages. */
export const makeListUsageLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listUsageLimitsOperation()),
  );

/** Returns information about a list of specified workgroups. This call returns one page. Use listWorkgroupsPages to read subsequent pages. */
export const makeListWorkgroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(listWorkgroupsOperation()),
  );

/** Creates or updates a resource policy. Currently, you can use policies to share snapshots across Amazon Web Services accounts. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(putResourcePolicyOperation()),
  );

/** Restore the data from a recovery point. */
export const makeRestoreFromRecoveryPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      restoreFromRecoveryPointOperation(),
    ),
  );

/** Restores a namespace from a snapshot. */
export const makeRestoreFromSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      restoreFromSnapshotOperation(),
    ),
  );

/** Restores a table from a recovery point to your Amazon Redshift Serverless instance. You can't use this operation to restore tables with interleaved sort keys. */
export const makeRestoreTableFromRecoveryPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      restoreTableFromRecoveryPointOperation(),
    ),
  );

/** Restores a table from a snapshot to your Amazon Redshift Serverless instance. You can't use this operation to restore tables with interleaved sort keys. */
export const makeRestoreTableFromSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      restoreTableFromSnapshotOperation(),
    ),
  );

/** Assigns one or more tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(tagResourceOperation()),
  );

/** Removes a tag or set of tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(untagResourceOperation()),
  );

/** Updates an Amazon Redshift Serverless certificate associated with a custom domain. */
export const makeUpdateCustomDomainAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      updateCustomDomainAssociationOperation(),
    ),
  );

/** Updates an Amazon Redshift Serverless managed endpoint. */
export const makeUpdateEndpointAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      updateEndpointAccessOperation(),
    ),
  );

/** Updates the configuration of Amazon Redshift Serverless with express configuration. Each request can update only one of configParameters, maxCapacity, or loggingConfiguration. */
export const makeUpdateExpressConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      updateExpressConfigurationOperation(),
    ),
  );

/** Modifies the lakehouse configuration for a namespace. This operation allows you to manage Amazon Redshift federated permissions and Amazon Web Services IAM Identity Center trusted identity propagation. */
export const makeUpdateLakehouseConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      updateLakehouseConfigurationOperation(),
    ),
  );

/** Updates a namespace with the specified settings. Unless required, you can't update multiple parameters in one request. For example, you must specify both adminUsername and adminUserPassword to update either field, but you can't update both kmsKeyId and logExports in a single request. */
export const makeUpdateNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(updateNamespaceOperation()),
  );

/** Updates a scheduled action. */
export const makeUpdateScheduledAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      updateScheduledActionOperation(),
    ),
  );

/** Updates a snapshot. */
export const makeUpdateSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(updateSnapshotOperation()),
  );

/** Updates a snapshot copy configuration. */
export const makeUpdateSnapshotCopyConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(
      updateSnapshotCopyConfigurationOperation(),
    ),
  );

/** Update a usage limit in Amazon Redshift Serverless. You can't update the usage type or period of a usage limit. */
export const makeUpdateUsageLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(updateUsageLimitOperation()),
  );

/** Updates a workgroup with the specified configuration settings. You can't update multiple parameters in one request. For example, you can update baseCapacity or port in a single request, but you can't update both in the same request. */
export const makeUpdateWorkgroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftServerlessService)(updateWorkgroupOperation()),
  );

/** The makeRedshiftServerlessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRedshiftServerlessClient = /* @__PURE__ */ map(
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
      /** Associates an IAM principal with an Amazon Redshift system-defined role on Amazon Redshift Serverless with express configuration. When the principal connects to the regional endpoint, its database user gets the associated system-defined role for monitoring, operational, or administrative tasks. A role association doesn't give access to your data. You must also have separate permissions to obtain credentials and connect to the regional endpoint. To associate multiple principals or role types, submit a separate request for each association. You can associate up to 10 principals with each role type. */
      createRoleAssociation: bindOperation(createRoleAssociationOperation()),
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
      /** Removes the association, if it exists, between an IAM principal and an Amazon Redshift system-defined role on Amazon Redshift Serverless with express configuration. This operation is idempotent. If the association doesn't exist, the request still succeeds. */
      deleteRoleAssociation: bindOperation(deleteRoleAssociationOperation()),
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
      /** Returns the configuration of Amazon Redshift Serverless with express configuration. The first call in an Amazon Web Services account and Amazon Web Services Region activates Amazon Redshift Serverless with express configuration in that Region. To use this operation, you must have the redshift-serverless:GetExpressConfiguration permission, and the iam:CreateServiceLinkedRole permission if the account doesn't already have the Amazon Redshift service-linked role. */
      getExpressConfiguration: bindOperation(
        getExpressConfigurationOperation(),
      ),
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
      /** Returns the role associations on Amazon Redshift Serverless with express configuration, grouped by role type. The response isn't paginated: it contains at most five role types with up to 10 principals each. */
      listRoleAssociations: bindOperation(listRoleAssociationsOperation()),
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
      /** Updates the configuration of Amazon Redshift Serverless with express configuration. Each request can update only one of configParameters, maxCapacity, or loggingConfiguration. */
      updateExpressConfiguration: bindOperation(
        updateExpressConfigurationOperation(),
      ),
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
