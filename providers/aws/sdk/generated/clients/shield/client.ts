import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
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
        locations: [
          "af-south-1",
          "ap-east-1",
          "ap-east-2",
          "ap-northeast-1",
          "ap-northeast-2",
          "ap-northeast-3",
          "ap-south-1",
          "ap-south-2",
          "ap-southeast-1",
          "ap-southeast-2",
          "ap-southeast-3",
          "ap-southeast-4",
          "ap-southeast-5",
          "ap-southeast-6",
          "ap-southeast-7",
          "ca-central-1",
          "ca-west-1",
          "eu-central-1",
          "eu-central-2",
          "eu-north-1",
          "eu-south-1",
          "eu-south-2",
          "eu-west-1",
          "eu-west-2",
          "eu-west-3",
          "il-central-1",
          "me-central-1",
          "me-south-1",
          "mx-central-1",
          "sa-east-1",
          "us-east-2",
          "us-west-1",
          "us-west-2",
          "aws-global",
        ],
        url: "https://shield.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://shield.{region}.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-us-gov"],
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
        locations: [
          "af-south-1",
          "ap-east-1",
          "ap-east-2",
          "ap-northeast-1",
          "ap-northeast-2",
          "ap-northeast-3",
          "ap-south-1",
          "ap-south-2",
          "ap-southeast-1",
          "ap-southeast-2",
          "ap-southeast-3",
          "ap-southeast-4",
          "ap-southeast-5",
          "ap-southeast-6",
          "ap-southeast-7",
          "ca-central-1",
          "ca-west-1",
          "eu-central-1",
          "eu-central-2",
          "eu-north-1",
          "eu-south-1",
          "eu-south-2",
          "eu-west-1",
          "eu-west-2",
          "eu-west-3",
          "il-central-1",
          "me-central-1",
          "me-south-1",
          "mx-central-1",
          "sa-east-1",
          "us-east-2",
          "us-west-1",
          "us-west-2",
          "aws-global",
        ],
        url: "https://shield-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://shield-fips.{region}.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-us-gov"],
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

const shieldErrors = {
  AccessDeniedForDependencyException: {
    name: "AccessDeniedForDependencyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AccessDeniedForDependencyException,
  },
  InvalidOperationException: {
    name: "InvalidOperationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidOperationException,
  },
  InvalidParameterException: {
    name: "InvalidParameterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterException,
  },
  LimitsExceededException: {
    name: "LimitsExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitsExceededException,
  },
  NoAssociatedRoleException: {
    name: "NoAssociatedRoleException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoAssociatedRoleException,
  },
  OptimisticLockException: {
    name: "OptimisticLockException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OptimisticLockException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  InternalErrorException: {
    name: "InternalErrorException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalErrorException,
  },
  InvalidResourceException: {
    name: "InvalidResourceException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidResourceException,
  },
  ResourceAlreadyExistsException: {
    name: "ResourceAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceAlreadyExistsException,
  },
  LockedSubscriptionException: {
    name: "LockedSubscriptionException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LockedSubscriptionException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AccessDeniedException,
  },
  InvalidPaginationTokenException: {
    name: "InvalidPaginationTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidPaginationTokenException,
  },
};

const associateDRTLogBucketOperation = {
  name: "AssociateDRTLogBucket",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.AssociateDRTLogBucket",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateDRTLogBucketRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateDRTLogBucketRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.AccessDeniedForDependencyException,
    shieldErrors.InvalidOperationException,
    shieldErrors.InvalidParameterException,
    shieldErrors.LimitsExceededException,
    shieldErrors.NoAssociatedRoleException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const associateDRTRoleOperation = {
  name: "AssociateDRTRole",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.AssociateDRTRole",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateDRTRoleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateDRTRoleRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.AccessDeniedForDependencyException,
    shieldErrors.InvalidOperationException,
    shieldErrors.InvalidParameterException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const associateHealthCheckOperation = {
  name: "AssociateHealthCheck",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.AssociateHealthCheck",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateHealthCheckRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateHealthCheckRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidParameterException,
    shieldErrors.InvalidResourceException,
    shieldErrors.LimitsExceededException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const associateProactiveEngagementDetailsOperation = {
  name: "AssociateProactiveEngagementDetails",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.AssociateProactiveEngagementDetails",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateProactiveEngagementDetailsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateProactiveEngagementDetailsRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidOperationException,
    shieldErrors.InvalidParameterException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const createProtectionOperation = {
  name: "CreateProtection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.CreateProtection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateProtectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateProtectionRequest,
  output: CreateProtectionResponse,
  errors: [
    shieldErrors.InvalidOperationException,
    shieldErrors.InvalidParameterException,
    shieldErrors.InvalidResourceException,
    shieldErrors.LimitsExceededException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceAlreadyExistsException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const createProtectionGroupOperation = {
  name: "CreateProtectionGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.CreateProtectionGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateProtectionGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateProtectionGroupRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidParameterException,
    shieldErrors.LimitsExceededException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceAlreadyExistsException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const createSubscriptionOperation = {
  name: "CreateSubscription",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.CreateSubscription",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateSubscriptionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateSubscriptionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.ResourceAlreadyExistsException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const deleteProtectionOperation = {
  name: "DeleteProtection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DeleteProtection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteProtectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteProtectionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const deleteProtectionGroupOperation = {
  name: "DeleteProtectionGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DeleteProtectionGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteProtectionGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteProtectionGroupRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const deleteSubscriptionOperation = {
  name: "DeleteSubscription",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DeleteSubscription",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteSubscriptionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteSubscriptionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.LockedSubscriptionException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const describeAttackOperation = {
  name: "DescribeAttack",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DescribeAttack",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeAttackRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeAttackRequest,
  output: DescribeAttackResponse,
  errors: [
    shieldErrors.AccessDeniedException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const describeAttackStatisticsOperation = {
  name: "DescribeAttackStatistics",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DescribeAttackStatistics",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeAttackStatisticsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeAttackStatisticsRequest,
  output: DescribeAttackStatisticsResponse,
  errors: [shieldErrors.InternalErrorException],
} as const;

const describeDRTAccessOperation = {
  name: "DescribeDRTAccess",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DescribeDRTAccess",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeDRTAccessRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDRTAccessRequest,
  output: DescribeDRTAccessResponse,
  errors: [
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const describeEmergencyContactSettingsOperation = {
  name: "DescribeEmergencyContactSettings",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DescribeEmergencyContactSettings",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeEmergencyContactSettingsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeEmergencyContactSettingsRequest,
  output: DescribeEmergencyContactSettingsResponse,
  errors: [
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const describeProtectionOperation = {
  name: "DescribeProtection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DescribeProtection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeProtectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeProtectionRequest,
  output: DescribeProtectionResponse,
  errors: [
    shieldErrors.InvalidParameterException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const describeProtectionGroupOperation = {
  name: "DescribeProtectionGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DescribeProtectionGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeProtectionGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeProtectionGroupRequest,
  output: DescribeProtectionGroupResponse,
  errors: [
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const describeSubscriptionOperation = {
  name: "DescribeSubscription",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DescribeSubscription",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeSubscriptionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeSubscriptionRequest,
  output: DescribeSubscriptionResponse,
  errors: [
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const disableApplicationLayerAutomaticResponseOperation = {
  name: "DisableApplicationLayerAutomaticResponse",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSShield_20160616.DisableApplicationLayerAutomaticResponse",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisableApplicationLayerAutomaticResponseRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisableApplicationLayerAutomaticResponseRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidOperationException,
    shieldErrors.InvalidParameterException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const disableProactiveEngagementOperation = {
  name: "DisableProactiveEngagement",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DisableProactiveEngagement",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisableProactiveEngagementRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisableProactiveEngagementRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidOperationException,
    shieldErrors.InvalidParameterException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const disassociateDRTLogBucketOperation = {
  name: "DisassociateDRTLogBucket",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DisassociateDRTLogBucket",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisassociateDRTLogBucketRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisassociateDRTLogBucketRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.AccessDeniedForDependencyException,
    shieldErrors.InvalidOperationException,
    shieldErrors.NoAssociatedRoleException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const disassociateDRTRoleOperation = {
  name: "DisassociateDRTRole",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DisassociateDRTRole",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisassociateDRTRoleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisassociateDRTRoleRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidOperationException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const disassociateHealthCheckOperation = {
  name: "DisassociateHealthCheck",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.DisassociateHealthCheck",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisassociateHealthCheckRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisassociateHealthCheckRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidParameterException,
    shieldErrors.InvalidResourceException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const enableApplicationLayerAutomaticResponseOperation = {
  name: "EnableApplicationLayerAutomaticResponse",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSShield_20160616.EnableApplicationLayerAutomaticResponse",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EnableApplicationLayerAutomaticResponseRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: EnableApplicationLayerAutomaticResponseRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidOperationException,
    shieldErrors.InvalidParameterException,
    shieldErrors.LimitsExceededException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const enableProactiveEngagementOperation = {
  name: "EnableProactiveEngagement",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.EnableProactiveEngagement",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EnableProactiveEngagementRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: EnableProactiveEngagementRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidOperationException,
    shieldErrors.InvalidParameterException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const getSubscriptionStateOperation = {
  name: "GetSubscriptionState",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.GetSubscriptionState",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetSubscriptionStateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetSubscriptionStateRequest,
  output: GetSubscriptionStateResponse,
  errors: [shieldErrors.InternalErrorException],
} as const;

const listAttacksOperation = {
  name: "ListAttacks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.ListAttacks",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "AttackSummaries",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListAttacksRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAttacksRequest,
  output: ListAttacksResponse,
  errors: [
    shieldErrors.InvalidOperationException,
    shieldErrors.InvalidParameterException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const listProtectionGroupsOperation = {
  name: "ListProtectionGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.ListProtectionGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListProtectionGroupsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListProtectionGroupsRequest,
  output: ListProtectionGroupsResponse,
  errors: [
    shieldErrors.InvalidPaginationTokenException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const listProtectionsOperation = {
  name: "ListProtections",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.ListProtections",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Protections",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListProtectionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListProtectionsRequest,
  output: ListProtectionsResponse,
  errors: [
    shieldErrors.InvalidPaginationTokenException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const listResourcesInProtectionGroupOperation = {
  name: "ListResourcesInProtectionGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.ListResourcesInProtectionGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListResourcesInProtectionGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListResourcesInProtectionGroupRequest,
  output: ListResourcesInProtectionGroupResponse,
  errors: [
    shieldErrors.InvalidPaginationTokenException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsForResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponse,
  errors: [
    shieldErrors.InvalidResourceException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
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
    shieldErrors.InvalidParameterException,
    shieldErrors.InvalidResourceException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidParameterException,
    shieldErrors.InvalidResourceException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const updateApplicationLayerAutomaticResponseOperation = {
  name: "UpdateApplicationLayerAutomaticResponse",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSShield_20160616.UpdateApplicationLayerAutomaticResponse",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateApplicationLayerAutomaticResponseRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateApplicationLayerAutomaticResponseRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidOperationException,
    shieldErrors.InvalidParameterException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const updateEmergencyContactSettingsOperation = {
  name: "UpdateEmergencyContactSettings",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.UpdateEmergencyContactSettings",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateEmergencyContactSettingsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateEmergencyContactSettingsRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidParameterException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const updateProtectionGroupOperation = {
  name: "UpdateProtectionGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.UpdateProtectionGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateProtectionGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateProtectionGroupRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidParameterException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

const updateSubscriptionOperation = {
  name: "UpdateSubscription",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSShield_20160616.UpdateSubscription",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateSubscriptionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateSubscriptionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    shieldErrors.InvalidParameterException,
    shieldErrors.LockedSubscriptionException,
    shieldErrors.OptimisticLockException,
    shieldErrors.ResourceNotFoundException,
    shieldErrors.InternalErrorException,
  ],
} as const;

/** The makeShieldClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeShieldClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(shieldService);
  const bindOperationPages = aws.bindOperationPages(shieldService);
  return {
    /** Authorizes the Shield Response Team (SRT) to access the specified Amazon S3 bucket containing log data such as Application Load Balancer access logs, CloudFront logs, or logs from third party sources. You can associate up to 10 Amazon S3 buckets with your subscription. Success means AWS accepted the request. */
    associateDRTLogBucket: bindOperation(associateDRTLogBucketOperation),
    /** Authorizes the Shield Response Team (SRT) using the specified role, to access your Amazon Web Services account to assist with DDoS attack mitigation during potential attacks. This enables the SRT to inspect your WAF configuration and create or update WAF rules and web ACLs. Success means AWS accepted the request. */
    associateDRTRole: bindOperation(associateDRTRoleOperation),
    /** Adds health-based detection to the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. Success means AWS accepted the request. */
    associateHealthCheck: bindOperation(associateHealthCheckOperation),
    /** Initializes proactive engagement and sets the list of contacts for the Shield Response Team (SRT) to use. You must provide at least one phone number in the emergency contact list. Success means AWS accepted the request. */
    associateProactiveEngagementDetails: bindOperation(
      associateProactiveEngagementDetailsOperation,
    ),
    /** Enables Shield Advanced for a specific Amazon Web Services resource. The resource can be an Amazon CloudFront distribution, Amazon Route 53 hosted zone, Global Accelerator standard accelerator, Elastic IP Address, Application Load Balancer, or a Classic Load Balancer. You can protect Amazon EC2 instances and Network Load Balancers by association with protected Amazon EC2 Elastic IP addresses. */
    createProtection: bindOperation(createProtectionOperation),
    /** Creates a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. Success means AWS accepted the request. */
    createProtectionGroup: bindOperation(createProtectionGroupOperation),
    /** Activates Shield Advanced for an account. Success means AWS accepted the request. */
    createSubscription: bindOperation(createSubscriptionOperation),
    /** Deletes an Shield Advanced Protection. Success means AWS accepted the request. */
    deleteProtection: bindOperation(deleteProtectionOperation),
    /** Removes the specified protection group. Success means AWS accepted the request. */
    deleteProtectionGroup: bindOperation(deleteProtectionGroupOperation),
    /** Removes Shield Advanced from an account. Shield Advanced requires a 1-year subscription commitment. You cannot delete a subscription prior to the completion of that commitment. Success means AWS accepted the request. */
    deleteSubscription: bindOperation(deleteSubscriptionOperation),
    /** Describes the details of a DDoS attack. */
    describeAttack: bindOperation(describeAttackOperation),
    /** Provides information about the number and type of attacks Shield has detected in the last year for all resources that belong to your account, regardless of whether you've defined Shield protections for them. This operation is available to Shield customers as well as to Shield Advanced customers. */
    describeAttackStatistics: bindOperation(describeAttackStatisticsOperation),
    /** Returns the current role and list of Amazon S3 log buckets used by the Shield Response Team (SRT) to access your Amazon Web Services account while assisting with attack mitigation. */
    describeDRTAccess: bindOperation(describeDRTAccessOperation),
    /** A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support. */
    describeEmergencyContactSettings: bindOperation(
      describeEmergencyContactSettingsOperation,
    ),
    /** Lists the details of a Protection object. */
    describeProtection: bindOperation(describeProtectionOperation),
    /** Returns the specification for the specified protection group. */
    describeProtectionGroup: bindOperation(describeProtectionGroupOperation),
    /** Provides details about the Shield Advanced subscription for an account. */
    describeSubscription: bindOperation(describeSubscriptionOperation),
    /** Disable the Shield Advanced automatic application layer DDoS mitigation feature for the protected resource. This stops Shield Advanced from creating, verifying, and applying WAF rules for attacks that it detects for the resource. Success means AWS accepted the request. */
    disableApplicationLayerAutomaticResponse: bindOperation(
      disableApplicationLayerAutomaticResponseOperation,
    ),
    /** Removes authorization from the Shield Response Team (SRT) to notify contacts about escalations to the SRT and to initiate proactive customer support. Success means AWS accepted the request. */
    disableProactiveEngagement: bindOperation(
      disableProactiveEngagementOperation,
    ),
    /** Removes the Shield Response Team's (SRT) access to the specified Amazon S3 bucket containing the logs that you shared previously. Success means AWS accepted the request. */
    disassociateDRTLogBucket: bindOperation(disassociateDRTLogBucketOperation),
    /** Removes the Shield Response Team's (SRT) access to your Amazon Web Services account. Success means AWS accepted the request. */
    disassociateDRTRole: bindOperation(disassociateDRTRoleOperation),
    /** Removes health-based detection from the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. Success means AWS accepted the request. */
    disassociateHealthCheck: bindOperation(disassociateHealthCheckOperation),
    /** Enable the Shield Advanced automatic application layer DDoS mitigation for the protected resource. Success means AWS accepted the request. */
    enableApplicationLayerAutomaticResponse: bindOperation(
      enableApplicationLayerAutomaticResponseOperation,
    ),
    /** Authorizes the Shield Response Team (SRT) to use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support. Success means AWS accepted the request. */
    enableProactiveEngagement: bindOperation(
      enableProactiveEngagementOperation,
    ),
    /** Returns the SubscriptionState, either Active or Inactive. */
    getSubscriptionState: bindOperation(getSubscriptionStateOperation),
    /** Returns all ongoing DDoS attacks or all DDoS attacks during a specified time period. This call returns one page. Use listAttacksPages to read subsequent pages. */
    listAttacks: bindOperation(listAttacksOperation),
    /** Retrieves ProtectionGroup objects for the account. You can retrieve all protection groups or you can provide filtering criteria and retrieve just the subset of protection groups that match the criteria. This call returns one page. Use listProtectionGroupsPages to read subsequent pages. */
    listProtectionGroups: bindOperation(listProtectionGroupsOperation),
    /** Retrieves Protection objects for the account. You can retrieve all protections or you can provide filtering criteria and retrieve just the subset of protections that match the criteria. This call returns one page. Use listProtectionsPages to read subsequent pages. */
    listProtections: bindOperation(listProtectionsOperation),
    /** Retrieves the resources that are included in the protection group. This call returns one page. Use listResourcesInProtectionGroupPages to read subsequent pages. */
    listResourcesInProtectionGroup: bindOperation(
      listResourcesInProtectionGroupOperation,
    ),
    /** Gets information about Amazon Web Services tags for a specified Amazon Resource Name (ARN) in Shield. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Adds or updates tags for a resource in Shield. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes tags from a resource in Shield. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates an existing Shield Advanced automatic application layer DDoS mitigation configuration for the specified resource. Success means AWS accepted the request. */
    updateApplicationLayerAutomaticResponse: bindOperation(
      updateApplicationLayerAutomaticResponseOperation,
    ),
    /** Updates the details of the list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support. Success means AWS accepted the request. */
    updateEmergencyContactSettings: bindOperation(
      updateEmergencyContactSettingsOperation,
    ),
    /** Updates an existing protection group. A protection group is a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. Success means AWS accepted the request. */
    updateProtectionGroup: bindOperation(updateProtectionGroupOperation),
    /** Updates the details of an existing subscription. Only enter values for parameters you want to change. Empty parameters are not updated. Success means AWS accepted the request. */
    updateSubscription: bindOperation(updateSubscriptionOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttacksPages: bindOperationPages(listAttacksOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProtectionGroupsPages: bindOperationPages(
      listProtectionGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProtectionsPages: bindOperationPages(listProtectionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourcesInProtectionGroupPages: bindOperationPages(
      listResourcesInProtectionGroupOperation,
    ),
  };
});
