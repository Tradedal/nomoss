import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AddProfilePermissionRequest as Schemas_AddProfilePermissionRequest,
  AddProfilePermissionResponseContent as Schemas_AddProfilePermissionResponseContent,
  BadRequestException as Schemas_BadRequestException,
  CancelSigningProfileRequest as Schemas_CancelSigningProfileRequest,
  ConflictException as Schemas_ConflictException,
  DescribeSigningJobRequest as Schemas_DescribeSigningJobRequest,
  DescribeSigningJobResponseContent as Schemas_DescribeSigningJobResponseContent,
  GetRevocationStatusRequest as Schemas_GetRevocationStatusRequest,
  GetRevocationStatusResponseContent as Schemas_GetRevocationStatusResponseContent,
  GetSigningPlatformRequest as Schemas_GetSigningPlatformRequest,
  GetSigningPlatformResponseContent as Schemas_GetSigningPlatformResponseContent,
  GetSigningProfileRequest as Schemas_GetSigningProfileRequest,
  GetSigningProfileResponseContent as Schemas_GetSigningProfileResponseContent,
  InternalServiceErrorException as Schemas_InternalServiceErrorException,
  ListProfilePermissionsRequest as Schemas_ListProfilePermissionsRequest,
  ListProfilePermissionsResponseContent as Schemas_ListProfilePermissionsResponseContent,
  ListSigningJobsRequest as Schemas_ListSigningJobsRequest,
  ListSigningJobsResponseContent as Schemas_ListSigningJobsResponseContent,
  ListSigningPlatformsRequest as Schemas_ListSigningPlatformsRequest,
  ListSigningPlatformsResponseContent as Schemas_ListSigningPlatformsResponseContent,
  ListSigningProfilesRequest as Schemas_ListSigningProfilesRequest,
  ListSigningProfilesResponseContent as Schemas_ListSigningProfilesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PutSigningProfileRequest as Schemas_PutSigningProfileRequest,
  PutSigningProfileResponseContent as Schemas_PutSigningProfileResponseContent,
  RemoveProfilePermissionRequest as Schemas_RemoveProfilePermissionRequest,
  RemoveProfilePermissionResponseContent as Schemas_RemoveProfilePermissionResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RevokeSignatureRequest as Schemas_RevokeSignatureRequest,
  RevokeSigningProfileRequest as Schemas_RevokeSigningProfileRequest,
  ServiceLimitExceededException as Schemas_ServiceLimitExceededException,
  SignPayloadRequest as Schemas_SignPayloadRequest,
  SignPayloadResponseContent as Schemas_SignPayloadResponseContent,
  StartSigningJobRequest as Schemas_StartSigningJobRequest,
  StartSigningJobResponseContent as Schemas_StartSigningJobResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const signerService: AwsServiceDefinition = {
  service: "com.amazonaws.signer#WallabyService",
  version: "2017-08-25",
  protocol: "restJson1",
  signingName: "signer",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://signer.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://signer.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://signer.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://signer.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://signer.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://signer.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://signer-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://signer-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://signer-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://signer-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://signer-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://signer-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://signer.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://signer.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://signer.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://signer.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://signer.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://signer.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://signer-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://signer-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://signer-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://signer-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://signer-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://signer-fips.{region}.api.amazonwebservices.eu",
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

const signerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const signerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const signerErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: Schemas_InternalServiceErrorException,
};

const signerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const signerErrorServiceLimitExceededException = {
  name: "ServiceLimitExceededException",
  retryable: null,
  schema: Schemas_ServiceLimitExceededException,
};

const signerErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const signerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const signerErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const signerErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const signerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const addProfilePermissionOperation = () =>
  ({
    name: "AddProfilePermission",
    method: "POST",
    path: "/signing-profiles/:profileName/permissions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AddProfilePermissionRequest.mapFields(
        FxStruct_pick(["profileName"]),
      ),
      payload: Schemas_AddProfilePermissionRequest.mapFields(
        FxStruct_pick([
          "principal",
          "revisionId",
          "profileVersion",
          "statementId",
          "action",
        ]),
      ),
    },
    input: Schemas_AddProfilePermissionRequest,
    output: Schemas_AddProfilePermissionResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorConflictException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorServiceLimitExceededException,
      signerErrorTooManyRequestsException,
      signerErrorValidationException,
    ],
  }) as const;

const cancelSigningProfileOperation = () =>
  ({
    name: "CancelSigningProfile",
    method: "DELETE",
    path: "/signing-profiles/:profileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelSigningProfileRequest.mapFields(
        FxStruct_pick(["profileName"]),
      ),
    },
    input: Schemas_CancelSigningProfileRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorTooManyRequestsException,
    ],
  }) as const;

const describeSigningJobOperation = () =>
  ({
    name: "DescribeSigningJob",
    method: "GET",
    path: "/signing-jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeSigningJobRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
    },
    input: Schemas_DescribeSigningJobRequest,
    output: Schemas_DescribeSigningJobResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorTooManyRequestsException,
    ],
  }) as const;

const getRevocationStatusOperation = () =>
  ({
    hostPrefix: "data-",
    name: "GetRevocationStatus",
    method: "GET",
    path: "/revocations",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetRevocationStatusRequest.mapFields(
        FxStruct_pick([
          "certificateHashes",
          "profileVersionArn",
          "platformId",
          "jobArn",
          "signatureTimestamp",
        ]),
      ),
    },
    input: Schemas_GetRevocationStatusRequest,
    output: Schemas_GetRevocationStatusResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorTooManyRequestsException,
      signerErrorValidationException,
    ],
  }) as const;

const getSigningPlatformOperation = () =>
  ({
    name: "GetSigningPlatform",
    method: "GET",
    path: "/signing-platforms/:platformId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSigningPlatformRequest.mapFields(
        FxStruct_pick(["platformId"]),
      ),
    },
    input: Schemas_GetSigningPlatformRequest,
    output: Schemas_GetSigningPlatformResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorTooManyRequestsException,
    ],
  }) as const;

const getSigningProfileOperation = () =>
  ({
    name: "GetSigningProfile",
    method: "GET",
    path: "/signing-profiles/:profileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSigningProfileRequest.mapFields(
        FxStruct_pick(["profileName"]),
      ),
      query: Schemas_GetSigningProfileRequest.mapFields(
        FxStruct_pick(["profileOwner"]),
      ),
    },
    input: Schemas_GetSigningProfileRequest,
    output: Schemas_GetSigningProfileResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorTooManyRequestsException,
    ],
  }) as const;

const listProfilePermissionsOperation = () =>
  ({
    name: "ListProfilePermissions",
    method: "GET",
    path: "/signing-profiles/:profileName/permissions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProfilePermissionsRequest.mapFields(
        FxStruct_pick(["profileName"]),
      ),
      query: Schemas_ListProfilePermissionsRequest.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_ListProfilePermissionsRequest,
    output: Schemas_ListProfilePermissionsResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorTooManyRequestsException,
      signerErrorValidationException,
    ],
  }) as const;

const listSigningJobsOperation = () =>
  ({
    name: "ListSigningJobs",
    method: "GET",
    path: "/signing-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSigningJobsRequest.mapFields(
        FxStruct_pick([
          "isRevoked",
          "requestedBy",
          "maxResults",
          "nextToken",
          "signatureExpiresBefore",
          "jobInvoker",
          "platformId",
          "signatureExpiresAfter",
          "status",
        ]),
      ),
    },
    input: Schemas_ListSigningJobsRequest,
    output: Schemas_ListSigningJobsResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorTooManyRequestsException,
      signerErrorValidationException,
    ],
  }) as const;

const listSigningPlatformsOperation = () =>
  ({
    name: "ListSigningPlatforms",
    method: "GET",
    path: "/signing-platforms",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSigningPlatformsRequest.mapFields(
        FxStruct_pick([
          "partner",
          "maxResults",
          "nextToken",
          "category",
          "target",
        ]),
      ),
    },
    input: Schemas_ListSigningPlatformsRequest,
    output: Schemas_ListSigningPlatformsResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorTooManyRequestsException,
      signerErrorValidationException,
    ],
  }) as const;

const listSigningProfilesOperation = () =>
  ({
    name: "ListSigningProfiles",
    method: "GET",
    path: "/signing-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSigningProfilesRequest.mapFields(
        FxStruct_pick([
          "includeCanceled",
          "maxResults",
          "nextToken",
          "statuses",
          "platformId",
        ]),
      ),
    },
    input: Schemas_ListSigningProfilesRequest,
    output: Schemas_ListSigningProfilesResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorTooManyRequestsException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      signerErrorBadRequestException,
      signerErrorInternalServiceErrorException,
      signerErrorNotFoundException,
      signerErrorTooManyRequestsException,
    ],
  }) as const;

const putSigningProfileOperation = () =>
  ({
    name: "PutSigningProfile",
    method: "PUT",
    path: "/signing-profiles/:profileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutSigningProfileRequest.mapFields(
        FxStruct_pick(["profileName"]),
      ),
      payload: Schemas_PutSigningProfileRequest.mapFields(
        FxStruct_pick([
          "signingParameters",
          "signatureValidityPeriod",
          "signingMaterial",
          "platformId",
          "overrides",
          "tags",
        ]),
      ),
    },
    input: Schemas_PutSigningProfileRequest,
    output: Schemas_PutSigningProfileResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorTooManyRequestsException,
      signerErrorValidationException,
    ],
  }) as const;

const removeProfilePermissionOperation = () =>
  ({
    name: "RemoveProfilePermission",
    method: "DELETE",
    path: "/signing-profiles/:profileName/permissions/:statementId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RemoveProfilePermissionRequest.mapFields(
        FxStruct_pick(["profileName", "statementId"]),
      ),
      query: Schemas_RemoveProfilePermissionRequest.mapFields(
        FxStruct_pick(["revisionId"]),
      ),
    },
    input: Schemas_RemoveProfilePermissionRequest,
    output: Schemas_RemoveProfilePermissionResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorConflictException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorTooManyRequestsException,
      signerErrorValidationException,
    ],
  }) as const;

const revokeSignatureOperation = () =>
  ({
    name: "RevokeSignature",
    method: "PUT",
    path: "/signing-jobs/:jobId/revoke",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RevokeSignatureRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
      payload: Schemas_RevokeSignatureRequest.mapFields(
        FxStruct_pick(["reason", "jobOwner"]),
      ),
    },
    input: Schemas_RevokeSignatureRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorTooManyRequestsException,
      signerErrorValidationException,
    ],
  }) as const;

const revokeSigningProfileOperation = () =>
  ({
    name: "RevokeSigningProfile",
    method: "PUT",
    path: "/signing-profiles/:profileName/revoke",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RevokeSigningProfileRequest.mapFields(
        FxStruct_pick(["profileName"]),
      ),
      payload: Schemas_RevokeSigningProfileRequest.mapFields(
        FxStruct_pick(["reason", "profileVersion", "effectiveTime"]),
      ),
    },
    input: Schemas_RevokeSigningProfileRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorTooManyRequestsException,
      signerErrorValidationException,
    ],
  }) as const;

const signPayloadOperation = () =>
  ({
    name: "SignPayload",
    method: "POST",
    path: "/signing-jobs/with-payload",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SignPayloadRequest.mapFields(
        FxStruct_pick([
          "profileName",
          "payload",
          "profileOwner",
          "payloadFormat",
        ]),
      ),
    },
    input: Schemas_SignPayloadRequest,
    output: Schemas_SignPayloadResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorTooManyRequestsException,
      signerErrorValidationException,
    ],
  }) as const;

const startSigningJobOperation = () =>
  ({
    name: "StartSigningJob",
    method: "POST",
    path: "/signing-jobs",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartSigningJobRequest.mapFields(
        FxStruct_pick([
          "profileName",
          "clientRequestToken",
          "destination",
          "profileOwner",
          "source",
        ]),
      ),
    },
    input: Schemas_StartSigningJobRequest,
    output: Schemas_StartSigningJobResponseContent,
    errors: [
      signerErrorAccessDeniedException,
      signerErrorInternalServiceErrorException,
      signerErrorResourceNotFoundException,
      signerErrorThrottlingException,
      signerErrorTooManyRequestsException,
      signerErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      signerErrorBadRequestException,
      signerErrorInternalServiceErrorException,
      signerErrorNotFoundException,
      signerErrorTooManyRequestsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      signerErrorBadRequestException,
      signerErrorInternalServiceErrorException,
      signerErrorNotFoundException,
      signerErrorTooManyRequestsException,
    ],
  }) as const;

/** Adds cross-account permissions to a signing profile. */
export const makeAddProfilePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(addProfilePermissionOperation()),
  );

/** Changes the state of an ACTIVE signing profile to CANCELED. A canceled profile is still viewable with the ListSigningProfiles operation, but it cannot perform new signing jobs. See Data Retention for more information on scheduled deletion of a canceled signing profile. Success means AWS accepted the request. */
export const makeCancelSigningProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(cancelSigningProfileOperation()),
  );

/** Returns information about a specific code signing job. You specify the job by using the jobId value that is returned by the StartSigningJob operation. */
export const makeDescribeSigningJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(describeSigningJobOperation()),
  );

/** Retrieves the revocation status of one or more of the signing profile, signing job, and signing certificate. */
export const makeGetRevocationStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(getRevocationStatusOperation()),
  );

/** Returns information on a specific signing platform. */
export const makeGetSigningPlatform = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(getSigningPlatformOperation()),
  );

/** Returns information on a specific signing profile. */
export const makeGetSigningProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(getSigningProfileOperation()),
  );

/** Lists the cross-account permissions associated with a signing profile. */
export const makeListProfilePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(listProfilePermissionsOperation()),
  );

/** Lists all your signing jobs. You can use the maxResults parameter to limit the number of signing jobs that are returned in the response. If additional jobs remain to be listed, AWS Signer returns a nextToken value. Use this value in subsequent calls to ListSigningJobs to fetch the remaining values. You can continue calling ListSigningJobs with your maxResults parameter and with new values that Signer returns in the nextToken parameter until all of your signing jobs have been returned. This call returns one page. Use listSigningJobsPages to read subsequent pages. */
export const makeListSigningJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(listSigningJobsOperation()),
  );

/** Lists all signing platforms available in AWS Signer that match the request parameters. If additional jobs remain to be listed, Signer returns a nextToken value. Use this value in subsequent calls to ListSigningJobs to fetch the remaining values. You can continue calling ListSigningJobs with your maxResults parameter and with new values that Signer returns in the nextToken parameter until all of your signing jobs have been returned. This call returns one page. Use listSigningPlatformsPages to read subsequent pages. */
export const makeListSigningPlatforms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(listSigningPlatformsOperation()),
  );

/** Lists all available signing profiles in your AWS account. Returns only profiles with an ACTIVE status unless the includeCanceled request field is set to true. If additional jobs remain to be listed, AWS Signer returns a nextToken value. Use this value in subsequent calls to ListSigningJobs to fetch the remaining values. You can continue calling ListSigningJobs with your maxResults parameter and with new values that Signer returns in the nextToken parameter until all of your signing jobs have been returned. This call returns one page. Use listSigningProfilesPages to read subsequent pages. */
export const makeListSigningProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(listSigningProfilesOperation()),
  );

/** Returns a list of the tags associated with a signing profile resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(listTagsForResourceOperation()),
  );

/** Creates a signing profile. A signing profile is a code-signing template that can be used to carry out a pre-defined signing job. */
export const makePutSigningProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(putSigningProfileOperation()),
  );

/** Removes cross-account permissions from a signing profile. */
export const makeRemoveProfilePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(removeProfilePermissionOperation()),
  );

/** Changes the state of a signing job to REVOKED. This indicates that the signature is no longer valid. Success means AWS accepted the request. */
export const makeRevokeSignature = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(revokeSignatureOperation()),
  );

/** Changes the state of a signing profile to REVOKED. This indicates that signatures generated using the signing profile after an effective start date are no longer valid. A revoked profile is still viewable with the ListSigningProfiles operation, but it cannot perform new signing jobs. See Data Retention for more information on scheduled deletion of a revoked signing profile. Success means AWS accepted the request. */
export const makeRevokeSigningProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(revokeSigningProfileOperation()),
  );

/** Signs a binary payload and returns a signature envelope. */
export const makeSignPayload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(signPayloadOperation()),
  );

/** Initiates a signing job to be performed on the code provided. Signing jobs are viewable by the ListSigningJobs operation. Note the following requirements: */
export const makeStartSigningJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(startSigningJobOperation()),
  );

/** Adds one or more tags to a signing profile. Tags are labels that you can use to identify and organize your AWS resources. Each tag consists of a key and an optional value. To specify the signing profile, use its Amazon Resource Name (ARN). To specify the tag, use a key-value pair. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(tagResourceOperation()),
  );

/** Removes one or more tags from a signing profile. To remove the tags, specify a list of tag keys. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(signerService)(untagResourceOperation()),
  );

/** The makeSignerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSignerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(signerService);
    const bindOperationPages = aws.bindOperationPages(signerService);
    const listSigningJobsOperationDefinition = listSigningJobsOperation();
    const listSigningPlatformsOperationDefinition =
      listSigningPlatformsOperation();
    const listSigningProfilesOperationDefinition =
      listSigningProfilesOperation();
    return {
      /** Adds cross-account permissions to a signing profile. */
      addProfilePermission: bindOperation(addProfilePermissionOperation()),
      /** Changes the state of an ACTIVE signing profile to CANCELED. A canceled profile is still viewable with the ListSigningProfiles operation, but it cannot perform new signing jobs. See Data Retention for more information on scheduled deletion of a canceled signing profile. Success means AWS accepted the request. */
      cancelSigningProfile: bindOperation(cancelSigningProfileOperation()),
      /** Returns information about a specific code signing job. You specify the job by using the jobId value that is returned by the StartSigningJob operation. */
      describeSigningJob: bindOperation(describeSigningJobOperation()),
      /** Retrieves the revocation status of one or more of the signing profile, signing job, and signing certificate. */
      getRevocationStatus: bindOperation(getRevocationStatusOperation()),
      /** Returns information on a specific signing platform. */
      getSigningPlatform: bindOperation(getSigningPlatformOperation()),
      /** Returns information on a specific signing profile. */
      getSigningProfile: bindOperation(getSigningProfileOperation()),
      /** Lists the cross-account permissions associated with a signing profile. */
      listProfilePermissions: bindOperation(listProfilePermissionsOperation()),
      /** Lists all your signing jobs. You can use the maxResults parameter to limit the number of signing jobs that are returned in the response. If additional jobs remain to be listed, AWS Signer returns a nextToken value. Use this value in subsequent calls to ListSigningJobs to fetch the remaining values. You can continue calling ListSigningJobs with your maxResults parameter and with new values that Signer returns in the nextToken parameter until all of your signing jobs have been returned. This call returns one page. Use listSigningJobsPages to read subsequent pages. */
      listSigningJobs: bindOperation(listSigningJobsOperationDefinition),
      /** Lists all signing platforms available in AWS Signer that match the request parameters. If additional jobs remain to be listed, Signer returns a nextToken value. Use this value in subsequent calls to ListSigningJobs to fetch the remaining values. You can continue calling ListSigningJobs with your maxResults parameter and with new values that Signer returns in the nextToken parameter until all of your signing jobs have been returned. This call returns one page. Use listSigningPlatformsPages to read subsequent pages. */
      listSigningPlatforms: bindOperation(
        listSigningPlatformsOperationDefinition,
      ),
      /** Lists all available signing profiles in your AWS account. Returns only profiles with an ACTIVE status unless the includeCanceled request field is set to true. If additional jobs remain to be listed, AWS Signer returns a nextToken value. Use this value in subsequent calls to ListSigningJobs to fetch the remaining values. You can continue calling ListSigningJobs with your maxResults parameter and with new values that Signer returns in the nextToken parameter until all of your signing jobs have been returned. This call returns one page. Use listSigningProfilesPages to read subsequent pages. */
      listSigningProfiles: bindOperation(
        listSigningProfilesOperationDefinition,
      ),
      /** Returns a list of the tags associated with a signing profile resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates a signing profile. A signing profile is a code-signing template that can be used to carry out a pre-defined signing job. */
      putSigningProfile: bindOperation(putSigningProfileOperation()),
      /** Removes cross-account permissions from a signing profile. */
      removeProfilePermission: bindOperation(
        removeProfilePermissionOperation(),
      ),
      /** Changes the state of a signing job to REVOKED. This indicates that the signature is no longer valid. Success means AWS accepted the request. */
      revokeSignature: bindOperation(revokeSignatureOperation()),
      /** Changes the state of a signing profile to REVOKED. This indicates that signatures generated using the signing profile after an effective start date are no longer valid. A revoked profile is still viewable with the ListSigningProfiles operation, but it cannot perform new signing jobs. See Data Retention for more information on scheduled deletion of a revoked signing profile. Success means AWS accepted the request. */
      revokeSigningProfile: bindOperation(revokeSigningProfileOperation()),
      /** Signs a binary payload and returns a signature envelope. */
      signPayload: bindOperation(signPayloadOperation()),
      /** Initiates a signing job to be performed on the code provided. Signing jobs are viewable by the ListSigningJobs operation. Note the following requirements: */
      startSigningJob: bindOperation(startSigningJobOperation()),
      /** Adds one or more tags to a signing profile. Tags are labels that you can use to identify and organize your AWS resources. Each tag consists of a key and an optional value. To specify the signing profile, use its Amazon Resource Name (ARN). To specify the tag, use a key-value pair. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from a signing profile. To remove the tags, specify a list of tag keys. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSigningJobsPages: bindOperationPages(
        listSigningJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSigningPlatformsPages: bindOperationPages(
        listSigningPlatformsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSigningProfilesPages: bindOperationPages(
        listSigningProfilesOperationDefinition,
      ),
    };
  },
);
