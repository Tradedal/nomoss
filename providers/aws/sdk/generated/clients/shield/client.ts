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
  AccessDeniedForDependencyException,
  AssociateDRTLogBucketRequest,
  AssociateDRTRoleRequest,
  AssociateHealthCheckRequest,
  AssociateProactiveEngagementDetailsRequest,
  CreateProtectionGroupRequest,
  CreateProtectionRequest,
  CreateProtectionResponse,
  CreateSubscriptionRequest,
  DeleteProtectionGroupRequest,
  DeleteProtectionRequest,
  DeleteSubscriptionRequest,
  DescribeAttackRequest,
  DescribeAttackResponse,
  DescribeAttackStatisticsRequest,
  DescribeAttackStatisticsResponse,
  DescribeDRTAccessRequest,
  DescribeDRTAccessResponse,
  DescribeEmergencyContactSettingsRequest,
  DescribeEmergencyContactSettingsResponse,
  DescribeProtectionGroupRequest,
  DescribeProtectionGroupResponse,
  DescribeProtectionRequest,
  DescribeProtectionResponse,
  DescribeSubscriptionRequest,
  DescribeSubscriptionResponse,
  DisableApplicationLayerAutomaticResponseRequest,
  DisableProactiveEngagementRequest,
  DisassociateDRTLogBucketRequest,
  DisassociateDRTRoleRequest,
  DisassociateHealthCheckRequest,
  EnableApplicationLayerAutomaticResponseRequest,
  EnableProactiveEngagementRequest,
  GetSubscriptionStateRequest,
  GetSubscriptionStateResponse,
  InternalErrorException,
  InvalidOperationException,
  InvalidPaginationTokenException,
  InvalidParameterException,
  InvalidResourceException,
  LimitsExceededException,
  ListAttacksRequest,
  ListAttacksResponse,
  ListProtectionGroupsRequest,
  ListProtectionGroupsResponse,
  ListProtectionsRequest,
  ListProtectionsResponse,
  ListResourcesInProtectionGroupRequest,
  ListResourcesInProtectionGroupResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  LockedSubscriptionException,
  NoAssociatedRoleException,
  OptimisticLockException,
  ResourceAlreadyExistsException,
  ResourceNotFoundException,
  TagResourceRequest,
  UntagResourceRequest,
  UpdateApplicationLayerAutomaticResponseRequest,
  UpdateEmergencyContactSettingsRequest,
  UpdateProtectionGroupRequest,
  UpdateSubscriptionRequest,
} from "./schemas.js";

export const shieldService: AwsServiceDefinition = {
  service: "com.amazonaws.shield#AWSShield_20160616",
  version: "2016-06-02",
  protocol: "awsJson1_1",
  signingName: "shield",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://shield.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "aws-us-gov"],
        url: "https://shield.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://shield.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://shield.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://shield.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://shield.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://shield.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://shield-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "aws-us-gov"],
        url: "https://shield-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://shield-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://shield-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://shield-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://shield-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://shield-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://shield.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://shield.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://shield.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://shield.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://shield.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://shield.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://shield-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://shield-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://shield-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://shield-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://shield-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://shield-fips.{region}.api.amazonwebservices.eu",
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

const shieldErrorAccessDeniedForDependencyException = {
  name: "AccessDeniedForDependencyException",
  retryable: null,
  schema: AccessDeniedForDependencyException,
};

const shieldErrorInvalidOperationException = {
  name: "InvalidOperationException",
  retryable: null,
  schema: InvalidOperationException,
};

const shieldErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const shieldErrorLimitsExceededException = {
  name: "LimitsExceededException",
  retryable: null,
  schema: LimitsExceededException,
};

const shieldErrorNoAssociatedRoleException = {
  name: "NoAssociatedRoleException",
  retryable: null,
  schema: NoAssociatedRoleException,
};

const shieldErrorOptimisticLockException = {
  name: "OptimisticLockException",
  retryable: null,
  schema: OptimisticLockException,
};

const shieldErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const shieldErrorInternalErrorException = {
  name: "InternalErrorException",
  retryable: null,
  schema: InternalErrorException,
};

const shieldErrorInvalidResourceException = {
  name: "InvalidResourceException",
  retryable: null,
  schema: InvalidResourceException,
};

const shieldErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: ResourceAlreadyExistsException,
};

const shieldErrorLockedSubscriptionException = {
  name: "LockedSubscriptionException",
  retryable: null,
  schema: LockedSubscriptionException,
};

const shieldErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const shieldErrorInvalidPaginationTokenException = {
  name: "InvalidPaginationTokenException",
  retryable: null,
  schema: InvalidPaginationTokenException,
};

const associateDRTLogBucketOperation = () =>
  ({
    name: "AssociateDRTLogBucket",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.AssociateDRTLogBucket",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateDRTLogBucketRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateDRTLogBucketRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorAccessDeniedForDependencyException,
      shieldErrorInvalidOperationException,
      shieldErrorInvalidParameterException,
      shieldErrorLimitsExceededException,
      shieldErrorNoAssociatedRoleException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const associateDRTRoleOperation = () =>
  ({
    name: "AssociateDRTRole",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.AssociateDRTRole",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateDRTRoleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateDRTRoleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorAccessDeniedForDependencyException,
      shieldErrorInvalidOperationException,
      shieldErrorInvalidParameterException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const associateHealthCheckOperation = () =>
  ({
    name: "AssociateHealthCheck",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.AssociateHealthCheck",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateHealthCheckRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateHealthCheckRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidParameterException,
      shieldErrorInvalidResourceException,
      shieldErrorLimitsExceededException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const associateProactiveEngagementDetailsOperation = () =>
  ({
    name: "AssociateProactiveEngagementDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.AssociateProactiveEngagementDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateProactiveEngagementDetailsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateProactiveEngagementDetailsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidOperationException,
      shieldErrorInvalidParameterException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const createProtectionOperation = () =>
  ({
    name: "CreateProtection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.CreateProtection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateProtectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateProtectionRequest,
    output: CreateProtectionResponse,
    errors: [
      shieldErrorInvalidOperationException,
      shieldErrorInvalidParameterException,
      shieldErrorInvalidResourceException,
      shieldErrorLimitsExceededException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceAlreadyExistsException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const createProtectionGroupOperation = () =>
  ({
    name: "CreateProtectionGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.CreateProtectionGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateProtectionGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateProtectionGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidParameterException,
      shieldErrorLimitsExceededException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceAlreadyExistsException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const createSubscriptionOperation = () =>
  ({
    name: "CreateSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.CreateSubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateSubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSubscriptionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorResourceAlreadyExistsException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const deleteProtectionOperation = () =>
  ({
    name: "DeleteProtection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DeleteProtection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteProtectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteProtectionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const deleteProtectionGroupOperation = () =>
  ({
    name: "DeleteProtectionGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DeleteProtectionGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteProtectionGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteProtectionGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const deleteSubscriptionOperation = () =>
  ({
    name: "DeleteSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DeleteSubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSubscriptionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorLockedSubscriptionException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const describeAttackOperation = () =>
  ({
    name: "DescribeAttack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DescribeAttack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAttackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAttackRequest,
    output: DescribeAttackResponse,
    errors: [
      shieldErrorAccessDeniedException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const describeAttackStatisticsOperation = () =>
  ({
    name: "DescribeAttackStatistics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DescribeAttackStatistics",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAttackStatisticsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAttackStatisticsRequest,
    output: DescribeAttackStatisticsResponse,
    errors: [shieldErrorInternalErrorException],
  }) as const;

const describeDRTAccessOperation = () =>
  ({
    name: "DescribeDRTAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DescribeDRTAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeDRTAccessRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDRTAccessRequest,
    output: DescribeDRTAccessResponse,
    errors: [
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const describeEmergencyContactSettingsOperation = () =>
  ({
    name: "DescribeEmergencyContactSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DescribeEmergencyContactSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeEmergencyContactSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEmergencyContactSettingsRequest,
    output: DescribeEmergencyContactSettingsResponse,
    errors: [
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const describeProtectionOperation = () =>
  ({
    name: "DescribeProtection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DescribeProtection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeProtectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeProtectionRequest,
    output: DescribeProtectionResponse,
    errors: [
      shieldErrorInvalidParameterException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const describeProtectionGroupOperation = () =>
  ({
    name: "DescribeProtectionGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DescribeProtectionGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeProtectionGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeProtectionGroupRequest,
    output: DescribeProtectionGroupResponse,
    errors: [
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const describeSubscriptionOperation = () =>
  ({
    name: "DescribeSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DescribeSubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeSubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSubscriptionRequest,
    output: DescribeSubscriptionResponse,
    errors: [
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const disableApplicationLayerAutomaticResponseOperation = () =>
  ({
    name: "DisableApplicationLayerAutomaticResponse",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSShield_20160616.DisableApplicationLayerAutomaticResponse",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisableApplicationLayerAutomaticResponseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableApplicationLayerAutomaticResponseRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidOperationException,
      shieldErrorInvalidParameterException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const disableProactiveEngagementOperation = () =>
  ({
    name: "DisableProactiveEngagement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DisableProactiveEngagement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisableProactiveEngagementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableProactiveEngagementRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidOperationException,
      shieldErrorInvalidParameterException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const disassociateDRTLogBucketOperation = () =>
  ({
    name: "DisassociateDRTLogBucket",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DisassociateDRTLogBucket",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateDRTLogBucketRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateDRTLogBucketRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorAccessDeniedForDependencyException,
      shieldErrorInvalidOperationException,
      shieldErrorNoAssociatedRoleException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const disassociateDRTRoleOperation = () =>
  ({
    name: "DisassociateDRTRole",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DisassociateDRTRole",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateDRTRoleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateDRTRoleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidOperationException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const disassociateHealthCheckOperation = () =>
  ({
    name: "DisassociateHealthCheck",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.DisassociateHealthCheck",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateHealthCheckRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateHealthCheckRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidParameterException,
      shieldErrorInvalidResourceException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const enableApplicationLayerAutomaticResponseOperation = () =>
  ({
    name: "EnableApplicationLayerAutomaticResponse",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSShield_20160616.EnableApplicationLayerAutomaticResponse",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: EnableApplicationLayerAutomaticResponseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableApplicationLayerAutomaticResponseRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidOperationException,
      shieldErrorInvalidParameterException,
      shieldErrorLimitsExceededException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const enableProactiveEngagementOperation = () =>
  ({
    name: "EnableProactiveEngagement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.EnableProactiveEngagement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: EnableProactiveEngagementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableProactiveEngagementRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidOperationException,
      shieldErrorInvalidParameterException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const getSubscriptionStateOperation = () =>
  ({
    name: "GetSubscriptionState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.GetSubscriptionState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSubscriptionStateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSubscriptionStateRequest,
    output: GetSubscriptionStateResponse,
    errors: [shieldErrorInternalErrorException],
  }) as const;

const listAttacksOperation = () =>
  ({
    name: "ListAttacks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.ListAttacks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAttacksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAttacksRequest,
    output: ListAttacksResponse,
    errors: [
      shieldErrorInvalidOperationException,
      shieldErrorInvalidParameterException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const listProtectionGroupsOperation = () =>
  ({
    name: "ListProtectionGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.ListProtectionGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListProtectionGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListProtectionGroupsRequest,
    output: ListProtectionGroupsResponse,
    errors: [
      shieldErrorInvalidPaginationTokenException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const listProtectionsOperation = () =>
  ({
    name: "ListProtections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.ListProtections",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListProtectionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListProtectionsRequest,
    output: ListProtectionsResponse,
    errors: [
      shieldErrorInvalidPaginationTokenException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const listResourcesInProtectionGroupOperation = () =>
  ({
    name: "ListResourcesInProtectionGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.ListResourcesInProtectionGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResourcesInProtectionGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResourcesInProtectionGroupRequest,
    output: ListResourcesInProtectionGroupResponse,
    errors: [
      shieldErrorInvalidPaginationTokenException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.ListTagsForResource",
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
      shieldErrorInvalidResourceException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.TagResource",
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
      shieldErrorInvalidParameterException,
      shieldErrorInvalidResourceException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.UntagResource",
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
      shieldErrorInvalidParameterException,
      shieldErrorInvalidResourceException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const updateApplicationLayerAutomaticResponseOperation = () =>
  ({
    name: "UpdateApplicationLayerAutomaticResponse",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSShield_20160616.UpdateApplicationLayerAutomaticResponse",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateApplicationLayerAutomaticResponseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateApplicationLayerAutomaticResponseRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidOperationException,
      shieldErrorInvalidParameterException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const updateEmergencyContactSettingsOperation = () =>
  ({
    name: "UpdateEmergencyContactSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.UpdateEmergencyContactSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateEmergencyContactSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateEmergencyContactSettingsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidParameterException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const updateProtectionGroupOperation = () =>
  ({
    name: "UpdateProtectionGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.UpdateProtectionGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateProtectionGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateProtectionGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidParameterException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

const updateSubscriptionOperation = () =>
  ({
    name: "UpdateSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShield_20160616.UpdateSubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateSubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSubscriptionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      shieldErrorInvalidParameterException,
      shieldErrorLockedSubscriptionException,
      shieldErrorOptimisticLockException,
      shieldErrorResourceNotFoundException,
      shieldErrorInternalErrorException,
    ],
  }) as const;

/** Authorizes the Shield Response Team (SRT) to access the specified Amazon S3 bucket containing log data such as Application Load Balancer access logs, CloudFront logs, or logs from third party sources. You can associate up to 10 Amazon S3 buckets with your subscription. Success means AWS accepted the request. */
export const makeAssociateDRTLogBucket = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(associateDRTLogBucketOperation()),
  );

/** Authorizes the Shield Response Team (SRT) using the specified role, to access your Amazon Web Services account to assist with DDoS attack mitigation during potential attacks. This enables the SRT to inspect your WAF configuration and create or update WAF rules and web ACLs. Success means AWS accepted the request. */
export const makeAssociateDRTRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(associateDRTRoleOperation()),
  );

/** Adds health-based detection to the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. Success means AWS accepted the request. */
export const makeAssociateHealthCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(associateHealthCheckOperation()),
  );

/** Initializes proactive engagement and sets the list of contacts for the Shield Response Team (SRT) to use. You must provide at least one phone number in the emergency contact list. Success means AWS accepted the request. */
export const makeAssociateProactiveEngagementDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(
      associateProactiveEngagementDetailsOperation(),
    ),
  );

/** Enables Shield Advanced for a specific Amazon Web Services resource. The resource can be an Amazon CloudFront distribution, Amazon Route 53 hosted zone, Global Accelerator standard accelerator, Elastic IP Address, Application Load Balancer, or a Classic Load Balancer. You can protect Amazon EC2 instances and Network Load Balancers by association with protected Amazon EC2 Elastic IP addresses. */
export const makeCreateProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(createProtectionOperation()),
  );

/** Creates a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. Success means AWS accepted the request. */
export const makeCreateProtectionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(createProtectionGroupOperation()),
  );

/** Activates Shield Advanced for an account. Success means AWS accepted the request. */
export const makeCreateSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(createSubscriptionOperation()),
  );

/** Deletes an Shield Advanced Protection. Success means AWS accepted the request. */
export const makeDeleteProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(deleteProtectionOperation()),
  );

/** Removes the specified protection group. Success means AWS accepted the request. */
export const makeDeleteProtectionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(deleteProtectionGroupOperation()),
  );

/** Removes Shield Advanced from an account. Shield Advanced requires a 1-year subscription commitment. You cannot delete a subscription prior to the completion of that commitment. Success means AWS accepted the request. */
export const makeDeleteSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(deleteSubscriptionOperation()),
  );

/** Describes the details of a DDoS attack. */
export const makeDescribeAttack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(describeAttackOperation()),
  );

/** Provides information about the number and type of attacks Shield has detected in the last year for all resources that belong to your account, regardless of whether you've defined Shield protections for them. This operation is available to Shield customers as well as to Shield Advanced customers. */
export const makeDescribeAttackStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(describeAttackStatisticsOperation()),
  );

/** Returns the current role and list of Amazon S3 log buckets used by the Shield Response Team (SRT) to access your Amazon Web Services account while assisting with attack mitigation. */
export const makeDescribeDRTAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(describeDRTAccessOperation()),
  );

/** A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support. */
export const makeDescribeEmergencyContactSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(
      describeEmergencyContactSettingsOperation(),
    ),
  );

/** Lists the details of a Protection object. */
export const makeDescribeProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(describeProtectionOperation()),
  );

/** Returns the specification for the specified protection group. */
export const makeDescribeProtectionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(describeProtectionGroupOperation()),
  );

/** Provides details about the Shield Advanced subscription for an account. */
export const makeDescribeSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(describeSubscriptionOperation()),
  );

/** Disable the Shield Advanced automatic application layer DDoS mitigation feature for the protected resource. This stops Shield Advanced from creating, verifying, and applying WAF rules for attacks that it detects for the resource. Success means AWS accepted the request. */
export const makeDisableApplicationLayerAutomaticResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(
      disableApplicationLayerAutomaticResponseOperation(),
    ),
  );

/** Removes authorization from the Shield Response Team (SRT) to notify contacts about escalations to the SRT and to initiate proactive customer support. Success means AWS accepted the request. */
export const makeDisableProactiveEngagement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(disableProactiveEngagementOperation()),
  );

/** Removes the Shield Response Team's (SRT) access to the specified Amazon S3 bucket containing the logs that you shared previously. Success means AWS accepted the request. */
export const makeDisassociateDRTLogBucket = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(disassociateDRTLogBucketOperation()),
  );

/** Removes the Shield Response Team's (SRT) access to your Amazon Web Services account. Success means AWS accepted the request. */
export const makeDisassociateDRTRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(disassociateDRTRoleOperation()),
  );

/** Removes health-based detection from the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. Success means AWS accepted the request. */
export const makeDisassociateHealthCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(disassociateHealthCheckOperation()),
  );

/** Enable the Shield Advanced automatic application layer DDoS mitigation for the protected resource. Success means AWS accepted the request. */
export const makeEnableApplicationLayerAutomaticResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(
      enableApplicationLayerAutomaticResponseOperation(),
    ),
  );

/** Authorizes the Shield Response Team (SRT) to use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support. Success means AWS accepted the request. */
export const makeEnableProactiveEngagement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(enableProactiveEngagementOperation()),
  );

/** Returns the SubscriptionState, either Active or Inactive. */
export const makeGetSubscriptionState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(getSubscriptionStateOperation()),
  );

/** Returns all ongoing DDoS attacks or all DDoS attacks during a specified time period. This call returns one page. Use listAttacksPages to read subsequent pages. */
export const makeListAttacks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(listAttacksOperation()),
  );

/** Retrieves ProtectionGroup objects for the account. You can retrieve all protection groups or you can provide filtering criteria and retrieve just the subset of protection groups that match the criteria. This call returns one page. Use listProtectionGroupsPages to read subsequent pages. */
export const makeListProtectionGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(listProtectionGroupsOperation()),
  );

/** Retrieves Protection objects for the account. You can retrieve all protections or you can provide filtering criteria and retrieve just the subset of protections that match the criteria. This call returns one page. Use listProtectionsPages to read subsequent pages. */
export const makeListProtections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(listProtectionsOperation()),
  );

/** Retrieves the resources that are included in the protection group. This call returns one page. Use listResourcesInProtectionGroupPages to read subsequent pages. */
export const makeListResourcesInProtectionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(listResourcesInProtectionGroupOperation()),
  );

/** Gets information about Amazon Web Services tags for a specified Amazon Resource Name (ARN) in Shield. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(listTagsForResourceOperation()),
  );

/** Adds or updates tags for a resource in Shield. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(tagResourceOperation()),
  );

/** Removes tags from a resource in Shield. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(untagResourceOperation()),
  );

/** Updates an existing Shield Advanced automatic application layer DDoS mitigation configuration for the specified resource. Success means AWS accepted the request. */
export const makeUpdateApplicationLayerAutomaticResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(
      updateApplicationLayerAutomaticResponseOperation(),
    ),
  );

/** Updates the details of the list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support. Success means AWS accepted the request. */
export const makeUpdateEmergencyContactSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(updateEmergencyContactSettingsOperation()),
  );

/** Updates an existing protection group. A protection group is a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. Success means AWS accepted the request. */
export const makeUpdateProtectionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(updateProtectionGroupOperation()),
  );

/** Updates the details of an existing subscription. Only enter values for parameters you want to change. Empty parameters are not updated. Success means AWS accepted the request. */
export const makeUpdateSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(shieldService)(updateSubscriptionOperation()),
  );

/** The makeShieldClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeShieldClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(shieldService);
  const bindOperationPages = aws.bindOperationPages(shieldService);
  const listAttacksOperationDefinition = listAttacksOperation();
  const listProtectionGroupsOperationDefinition =
    listProtectionGroupsOperation();
  const listProtectionsOperationDefinition = listProtectionsOperation();
  const listResourcesInProtectionGroupOperationDefinition =
    listResourcesInProtectionGroupOperation();
  return {
    /** Authorizes the Shield Response Team (SRT) to access the specified Amazon S3 bucket containing log data such as Application Load Balancer access logs, CloudFront logs, or logs from third party sources. You can associate up to 10 Amazon S3 buckets with your subscription. Success means AWS accepted the request. */
    associateDRTLogBucket: bindOperation(associateDRTLogBucketOperation()),
    /** Authorizes the Shield Response Team (SRT) using the specified role, to access your Amazon Web Services account to assist with DDoS attack mitigation during potential attacks. This enables the SRT to inspect your WAF configuration and create or update WAF rules and web ACLs. Success means AWS accepted the request. */
    associateDRTRole: bindOperation(associateDRTRoleOperation()),
    /** Adds health-based detection to the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. Success means AWS accepted the request. */
    associateHealthCheck: bindOperation(associateHealthCheckOperation()),
    /** Initializes proactive engagement and sets the list of contacts for the Shield Response Team (SRT) to use. You must provide at least one phone number in the emergency contact list. Success means AWS accepted the request. */
    associateProactiveEngagementDetails: bindOperation(
      associateProactiveEngagementDetailsOperation(),
    ),
    /** Enables Shield Advanced for a specific Amazon Web Services resource. The resource can be an Amazon CloudFront distribution, Amazon Route 53 hosted zone, Global Accelerator standard accelerator, Elastic IP Address, Application Load Balancer, or a Classic Load Balancer. You can protect Amazon EC2 instances and Network Load Balancers by association with protected Amazon EC2 Elastic IP addresses. */
    createProtection: bindOperation(createProtectionOperation()),
    /** Creates a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. Success means AWS accepted the request. */
    createProtectionGroup: bindOperation(createProtectionGroupOperation()),
    /** Activates Shield Advanced for an account. Success means AWS accepted the request. */
    createSubscription: bindOperation(createSubscriptionOperation()),
    /** Deletes an Shield Advanced Protection. Success means AWS accepted the request. */
    deleteProtection: bindOperation(deleteProtectionOperation()),
    /** Removes the specified protection group. Success means AWS accepted the request. */
    deleteProtectionGroup: bindOperation(deleteProtectionGroupOperation()),
    /** Removes Shield Advanced from an account. Shield Advanced requires a 1-year subscription commitment. You cannot delete a subscription prior to the completion of that commitment. Success means AWS accepted the request. */
    deleteSubscription: bindOperation(deleteSubscriptionOperation()),
    /** Describes the details of a DDoS attack. */
    describeAttack: bindOperation(describeAttackOperation()),
    /** Provides information about the number and type of attacks Shield has detected in the last year for all resources that belong to your account, regardless of whether you've defined Shield protections for them. This operation is available to Shield customers as well as to Shield Advanced customers. */
    describeAttackStatistics: bindOperation(
      describeAttackStatisticsOperation(),
    ),
    /** Returns the current role and list of Amazon S3 log buckets used by the Shield Response Team (SRT) to access your Amazon Web Services account while assisting with attack mitigation. */
    describeDRTAccess: bindOperation(describeDRTAccessOperation()),
    /** A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support. */
    describeEmergencyContactSettings: bindOperation(
      describeEmergencyContactSettingsOperation(),
    ),
    /** Lists the details of a Protection object. */
    describeProtection: bindOperation(describeProtectionOperation()),
    /** Returns the specification for the specified protection group. */
    describeProtectionGroup: bindOperation(describeProtectionGroupOperation()),
    /** Provides details about the Shield Advanced subscription for an account. */
    describeSubscription: bindOperation(describeSubscriptionOperation()),
    /** Disable the Shield Advanced automatic application layer DDoS mitigation feature for the protected resource. This stops Shield Advanced from creating, verifying, and applying WAF rules for attacks that it detects for the resource. Success means AWS accepted the request. */
    disableApplicationLayerAutomaticResponse: bindOperation(
      disableApplicationLayerAutomaticResponseOperation(),
    ),
    /** Removes authorization from the Shield Response Team (SRT) to notify contacts about escalations to the SRT and to initiate proactive customer support. Success means AWS accepted the request. */
    disableProactiveEngagement: bindOperation(
      disableProactiveEngagementOperation(),
    ),
    /** Removes the Shield Response Team's (SRT) access to the specified Amazon S3 bucket containing the logs that you shared previously. Success means AWS accepted the request. */
    disassociateDRTLogBucket: bindOperation(
      disassociateDRTLogBucketOperation(),
    ),
    /** Removes the Shield Response Team's (SRT) access to your Amazon Web Services account. Success means AWS accepted the request. */
    disassociateDRTRole: bindOperation(disassociateDRTRoleOperation()),
    /** Removes health-based detection from the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. Success means AWS accepted the request. */
    disassociateHealthCheck: bindOperation(disassociateHealthCheckOperation()),
    /** Enable the Shield Advanced automatic application layer DDoS mitigation for the protected resource. Success means AWS accepted the request. */
    enableApplicationLayerAutomaticResponse: bindOperation(
      enableApplicationLayerAutomaticResponseOperation(),
    ),
    /** Authorizes the Shield Response Team (SRT) to use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support. Success means AWS accepted the request. */
    enableProactiveEngagement: bindOperation(
      enableProactiveEngagementOperation(),
    ),
    /** Returns the SubscriptionState, either Active or Inactive. */
    getSubscriptionState: bindOperation(getSubscriptionStateOperation()),
    /** Returns all ongoing DDoS attacks or all DDoS attacks during a specified time period. This call returns one page. Use listAttacksPages to read subsequent pages. */
    listAttacks: bindOperation(listAttacksOperationDefinition),
    /** Retrieves ProtectionGroup objects for the account. You can retrieve all protection groups or you can provide filtering criteria and retrieve just the subset of protection groups that match the criteria. This call returns one page. Use listProtectionGroupsPages to read subsequent pages. */
    listProtectionGroups: bindOperation(
      listProtectionGroupsOperationDefinition,
    ),
    /** Retrieves Protection objects for the account. You can retrieve all protections or you can provide filtering criteria and retrieve just the subset of protections that match the criteria. This call returns one page. Use listProtectionsPages to read subsequent pages. */
    listProtections: bindOperation(listProtectionsOperationDefinition),
    /** Retrieves the resources that are included in the protection group. This call returns one page. Use listResourcesInProtectionGroupPages to read subsequent pages. */
    listResourcesInProtectionGroup: bindOperation(
      listResourcesInProtectionGroupOperationDefinition,
    ),
    /** Gets information about Amazon Web Services tags for a specified Amazon Resource Name (ARN) in Shield. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Adds or updates tags for a resource in Shield. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from a resource in Shield. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an existing Shield Advanced automatic application layer DDoS mitigation configuration for the specified resource. Success means AWS accepted the request. */
    updateApplicationLayerAutomaticResponse: bindOperation(
      updateApplicationLayerAutomaticResponseOperation(),
    ),
    /** Updates the details of the list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support. Success means AWS accepted the request. */
    updateEmergencyContactSettings: bindOperation(
      updateEmergencyContactSettingsOperation(),
    ),
    /** Updates an existing protection group. A protection group is a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. Success means AWS accepted the request. */
    updateProtectionGroup: bindOperation(updateProtectionGroupOperation()),
    /** Updates the details of an existing subscription. Only enter values for parameters you want to change. Empty parameters are not updated. Success means AWS accepted the request. */
    updateSubscription: bindOperation(updateSubscriptionOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttacksPages: bindOperationPages(listAttacksOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProtectionGroupsPages: bindOperationPages(
      listProtectionGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProtectionsPages: bindOperationPages(
      listProtectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourcesInProtectionGroupPages: bindOperationPages(
      listResourcesInProtectionGroupOperationDefinition,
    ),
  };
});
