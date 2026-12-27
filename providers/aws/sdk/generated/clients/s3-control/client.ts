import {
  awsRestXmlDocument,
  awsRestXmlPayload,
  awsRestXmlRequest,
  readWrappedRestXmlErrorDocument,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { map } from "effect/Effect";
import { Empty, encodeToWithHeaders } from "effect/http-api/HttpApiSchema";
import { encodeKeys, toCodecStringTree } from "effect/Schema";
import { assign, pick, renameKeys } from "effect/Struct";
import {
  AssociateAccessGrantsIdentityCenterRequest,
  BadRequestException,
  BucketAlreadyExists,
  BucketAlreadyOwnedByYou,
  CreateAccessGrantRequest,
  CreateAccessGrantResult,
  CreateAccessGrantsInstanceRequest,
  CreateAccessGrantsInstanceResult,
  CreateAccessGrantsLocationRequest,
  CreateAccessGrantsLocationResult,
  CreateAccessPointForObjectLambdaRequest,
  CreateAccessPointForObjectLambdaResult,
  CreateAccessPointRequest,
  CreateAccessPointResult,
  CreateBucketRequest,
  CreateBucketResult,
  CreateJobRequest,
  CreateJobResult,
  CreateMultiRegionAccessPointRequest,
  CreateMultiRegionAccessPointResult,
  CreateStorageLensGroupRequest,
  DeleteAccessGrantRequest,
  DeleteAccessGrantsInstanceRequest,
  DeleteAccessGrantsInstanceResourcePolicyRequest,
  DeleteAccessGrantsLocationRequest,
  DeleteAccessPointForObjectLambdaRequest,
  DeleteAccessPointPolicyForObjectLambdaRequest,
  DeleteAccessPointPolicyRequest,
  DeleteAccessPointRequest,
  DeleteAccessPointScopeRequest,
  DeleteBucketLifecycleConfigurationRequest,
  DeleteBucketPolicyRequest,
  DeleteBucketReplicationRequest,
  DeleteBucketRequest,
  DeleteBucketTaggingRequest,
  DeleteJobTaggingRequest,
  DeleteMultiRegionAccessPointRequest,
  DeleteMultiRegionAccessPointResult,
  DeletePublicAccessBlockRequest,
  DeleteStorageLensConfigurationRequest,
  DeleteStorageLensConfigurationTaggingRequest,
  DeleteStorageLensGroupRequest,
  DescribeJobRequest,
  DescribeJobResult,
  DescribeMultiRegionAccessPointOperationRequest,
  DescribeMultiRegionAccessPointOperationResult,
  DissociateAccessGrantsIdentityCenterRequest,
  GetAccessGrantRequest,
  GetAccessGrantResult,
  GetAccessGrantsInstanceForPrefixRequest,
  GetAccessGrantsInstanceForPrefixResult,
  GetAccessGrantsInstanceRequest,
  GetAccessGrantsInstanceResourcePolicyRequest,
  GetAccessGrantsInstanceResourcePolicyResult,
  GetAccessGrantsInstanceResult,
  GetAccessGrantsLocationRequest,
  GetAccessGrantsLocationResult,
  GetAccessPointConfigurationForObjectLambdaRequest,
  GetAccessPointConfigurationForObjectLambdaResult,
  GetAccessPointForObjectLambdaRequest,
  GetAccessPointForObjectLambdaResult,
  GetAccessPointPolicyForObjectLambdaRequest,
  GetAccessPointPolicyForObjectLambdaResult,
  GetAccessPointPolicyRequest,
  GetAccessPointPolicyResult,
  GetAccessPointPolicyStatusForObjectLambdaRequest,
  GetAccessPointPolicyStatusForObjectLambdaResult,
  GetAccessPointPolicyStatusRequest,
  GetAccessPointPolicyStatusResult,
  GetAccessPointRequest,
  GetAccessPointResult,
  GetAccessPointScopeRequest,
  GetAccessPointScopeResult,
  GetBucketLifecycleConfigurationRequest,
  GetBucketLifecycleConfigurationResult,
  GetBucketPolicyRequest,
  GetBucketPolicyResult,
  GetBucketReplicationRequest,
  GetBucketReplicationResult,
  GetBucketRequest,
  GetBucketResult,
  GetBucketTaggingRequest,
  GetBucketTaggingResult,
  GetBucketVersioningRequest,
  GetBucketVersioningResult,
  GetDataAccessRequest,
  GetDataAccessResult,
  GetJobTaggingRequest,
  GetJobTaggingResult,
  GetMultiRegionAccessPointPolicyRequest,
  GetMultiRegionAccessPointPolicyResult,
  GetMultiRegionAccessPointPolicyStatusRequest,
  GetMultiRegionAccessPointPolicyStatusResult,
  GetMultiRegionAccessPointRequest,
  GetMultiRegionAccessPointResult,
  GetMultiRegionAccessPointRoutesRequest,
  GetMultiRegionAccessPointRoutesResult,
  GetPublicAccessBlockOutput,
  GetPublicAccessBlockRequest,
  GetStorageLensConfigurationRequest,
  GetStorageLensConfigurationResult,
  GetStorageLensConfigurationTaggingRequest,
  GetStorageLensConfigurationTaggingResult,
  GetStorageLensGroupRequest,
  GetStorageLensGroupResult,
  IdempotencyException,
  InternalServiceException,
  InvalidNextTokenException,
  InvalidRequestException,
  JobStatusException,
  ListAccessGrantsInstancesRequest,
  ListAccessGrantsInstancesResult,
  ListAccessGrantsLocationsRequest,
  ListAccessGrantsLocationsResult,
  ListAccessGrantsRequest,
  ListAccessGrantsResult,
  ListAccessPointsForDirectoryBucketsRequest,
  ListAccessPointsForDirectoryBucketsResult,
  ListAccessPointsForObjectLambdaRequest,
  ListAccessPointsForObjectLambdaResult,
  ListAccessPointsRequest,
  ListAccessPointsResult,
  ListCallerAccessGrantsRequest,
  ListCallerAccessGrantsResult,
  ListJobsRequest,
  ListJobsResult,
  ListMultiRegionAccessPointsRequest,
  ListMultiRegionAccessPointsResult,
  ListRegionalBucketsRequest,
  ListRegionalBucketsResult,
  ListStorageLensConfigurationsRequest,
  ListStorageLensConfigurationsResult,
  ListStorageLensGroupsRequest,
  ListStorageLensGroupsResult,
  ListTagsForResourceRequest,
  ListTagsForResourceResult,
  NoSuchPublicAccessBlockConfiguration,
  NotFoundException,
  PutAccessGrantsInstanceResourcePolicyRequest,
  PutAccessGrantsInstanceResourcePolicyResult,
  PutAccessPointConfigurationForObjectLambdaRequest,
  PutAccessPointPolicyForObjectLambdaRequest,
  PutAccessPointPolicyRequest,
  PutAccessPointScopeRequest,
  PutBucketLifecycleConfigurationRequest,
  PutBucketPolicyRequest,
  PutBucketReplicationRequest,
  PutBucketTaggingRequest,
  PutBucketVersioningRequest,
  PutJobTaggingRequest,
  PutMultiRegionAccessPointPolicyRequest,
  PutMultiRegionAccessPointPolicyResult,
  PutPublicAccessBlockRequest,
  PutStorageLensConfigurationRequest,
  PutStorageLensConfigurationTaggingRequest,
  SubmitMultiRegionAccessPointRoutesRequest,
  TagResourceRequest,
  TooManyRequestsException,
  TooManyTagsException,
  UntagResourceRequest,
  UpdateAccessGrantsLocationRequest,
  UpdateAccessGrantsLocationResult,
  UpdateJobPriorityRequest,
  UpdateJobPriorityResult,
  UpdateJobStatusRequest,
  UpdateJobStatusResult,
  UpdateStorageLensGroupRequest,
} from "./schemas.js";
import {
  s3ControlService,
  s3ControlServiceRoute1,
  s3ControlServiceRoute2,
  s3ControlServiceRoute3,
} from "./service.js";

const s3ControlErrorBucketAlreadyExists = {
  name: "BucketAlreadyExists",
  retryable: null,
  schema: BucketAlreadyExists,
};

const s3ControlErrorBucketAlreadyOwnedByYou = {
  name: "BucketAlreadyOwnedByYou",
  retryable: null,
  schema: BucketAlreadyOwnedByYou,
};

const s3ControlErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const s3ControlErrorIdempotencyException = {
  name: "IdempotencyException",
  retryable: null,
  schema: IdempotencyException,
};

const s3ControlErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: InternalServiceException,
};

const s3ControlErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const s3ControlErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const s3ControlErrorNoSuchPublicAccessBlockConfiguration = {
  name: "NoSuchPublicAccessBlockConfiguration",
  retryable: null,
  schema: NoSuchPublicAccessBlockConfiguration,
};

const s3ControlErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const s3ControlErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const s3ControlErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const s3ControlErrorJobStatusException = {
  name: "JobStatusException",
  retryable: null,
  schema: JobStatusException,
};

const associateAccessGrantsIdentityCenterOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "AssociateAccessGrantsIdentityCenter",
    method: "POST",
    path: "/v20180820/accessgrantsinstance/identitycenter",
    requestChecksum: {},
    requestFields: {
      headers: AssociateAccessGrantsIdentityCenterRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        AssociateAccessGrantsIdentityCenterRequest.mapFields(
          pick(["IdentityCenterArn"]),
        ),
        AssociateAccessGrantsIdentityCenterRequest.xmlFields([
          "IdentityCenterArn",
        ]),
        {
          name: "AssociateAccessGrantsIdentityCenterRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: AssociateAccessGrantsIdentityCenterRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createAccessGrantOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateAccessGrant",
    method: "POST",
    path: "/v20180820/accessgrantsinstance/grant",
    requestChecksum: {},
    requestFields: {
      headers: CreateAccessGrantRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        CreateAccessGrantRequest.mapFields(
          pick([
            "Grantee",
            "AccessGrantsLocationConfiguration",
            "ApplicationArn",
            "Permission",
            "S3PrefixType",
            "Tags",
            "AccessGrantsLocationId",
          ]),
        ),
        CreateAccessGrantRequest.xmlFields([
          "Grantee",
          "AccessGrantsLocationConfiguration",
          "ApplicationArn",
          "Permission",
          "S3PrefixType",
          "Tags",
          "AccessGrantsLocationId",
        ]),
        {
          name: "CreateAccessGrantRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: CreateAccessGrantRequest,
    output: awsRestXmlDocument(
      "CreateAccessGrantResult",
      CreateAccessGrantResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createAccessGrantsInstanceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateAccessGrantsInstance",
    method: "POST",
    path: "/v20180820/accessgrantsinstance",
    requestChecksum: {},
    requestFields: {
      headers: CreateAccessGrantsInstanceRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        CreateAccessGrantsInstanceRequest.mapFields(
          pick(["IdentityCenterArn", "Tags"]),
        ),
        CreateAccessGrantsInstanceRequest.xmlFields([
          "IdentityCenterArn",
          "Tags",
        ]),
        {
          name: "CreateAccessGrantsInstanceRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: CreateAccessGrantsInstanceRequest,
    output: awsRestXmlDocument(
      "CreateAccessGrantsInstanceResult",
      CreateAccessGrantsInstanceResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createAccessGrantsLocationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateAccessGrantsLocation",
    method: "POST",
    path: "/v20180820/accessgrantsinstance/location",
    requestChecksum: {},
    requestFields: {
      headers: CreateAccessGrantsLocationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        CreateAccessGrantsLocationRequest.mapFields(
          pick(["LocationScope", "IAMRoleArn", "Tags"]),
        ),
        CreateAccessGrantsLocationRequest.xmlFields([
          "LocationScope",
          "IAMRoleArn",
          "Tags",
        ]),
        {
          name: "CreateAccessGrantsLocationRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: CreateAccessGrantsLocationRequest,
    output: awsRestXmlDocument(
      "CreateAccessGrantsLocationResult",
      CreateAccessGrantsLocationResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateAccessPoint",
    method: "PUT",
    path: "/v20180820/accesspoint/:Name",
    requestFields: {
      params: CreateAccessPointRequest.mapFields(pick(["Name"])),
      headers: CreateAccessPointRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        CreateAccessPointRequest.mapFields(
          pick([
            "PublicAccessBlockConfiguration",
            "Scope",
            "Bucket",
            "BucketAccountId",
            "VpcConfiguration",
            "Tags",
          ]),
        ),
        CreateAccessPointRequest.xmlFields([
          "PublicAccessBlockConfiguration",
          "Scope",
          "Bucket",
          "BucketAccountId",
          "VpcConfiguration",
          "Tags",
        ]),
        {
          name: "CreateAccessPointRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: CreateAccessPointRequest,
    output: awsRestXmlDocument(
      "CreateAccessPointResult",
      CreateAccessPointResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createAccessPointForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateAccessPointForObjectLambda",
    method: "PUT",
    path: "/v20180820/accesspointforobjectlambda/:Name",
    requestFields: {
      params: CreateAccessPointForObjectLambdaRequest.mapFields(pick(["Name"])),
      headers: CreateAccessPointForObjectLambdaRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        CreateAccessPointForObjectLambdaRequest.mapFields(
          pick(["Configuration"]),
        ),
        CreateAccessPointForObjectLambdaRequest.xmlFields(["Configuration"]),
        {
          name: "CreateAccessPointForObjectLambdaRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: CreateAccessPointForObjectLambdaRequest,
    output: awsRestXmlDocument(
      "CreateAccessPointForObjectLambdaResult",
      CreateAccessPointForObjectLambdaResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createBucketOperation = () =>
  ({
    name: "CreateBucket",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket",
    requestChecksum: {},
    requestFields: {
      params: CreateBucketRequest.mapFields(pick(["Bucket"])),
      headers: CreateBucketRequest.mapFields(
        pick([
          "GrantReadACP",
          "OutpostId",
          "GrantFullControl",
          "GrantRead",
          "ACL",
          "ObjectLockEnabledForBucket",
          "GrantWrite",
          "GrantWriteACP",
        ]),
      ).pipe(
        encodeKeys({
          GrantReadACP: "x-amz-grant-read-acp",
          OutpostId: "x-amz-outpost-id",
          GrantFullControl: "x-amz-grant-full-control",
          GrantRead: "x-amz-grant-read",
          ACL: "x-amz-acl",
          ObjectLockEnabledForBucket: "x-amz-bucket-object-lock-enabled",
          GrantWrite: "x-amz-grant-write",
          GrantWriteACP: "x-amz-grant-write-acp",
        }),
      ),
      payload: awsRestXmlRequest(
        CreateBucketRequest.mapFields(pick(["CreateBucketConfiguration"])),
        CreateBucketRequest.fields.CreateBucketConfiguration,
        {
          name: "CreateBucketConfiguration",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
        (value) => value.CreateBucketConfiguration,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: CreateBucketRequest,
    output: CreateBucketResult.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateBucketResult",
            CreateBucketResult.xmlFields(["BucketArn"]),
          ),
          headers: {
            location: toCodecStringTree(CreateBucketResult.fields.Location),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["BucketArn"]),
            headers: renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      s3ControlErrorBucketAlreadyExists,
      s3ControlErrorBucketAlreadyOwnedByYou,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createJobOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateJob",
    method: "POST",
    path: "/v20180820/jobs",
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      headers: CreateJobRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        CreateJobRequest.mapFields(
          pick([
            "ClientRequestToken",
            "Description",
            "ManifestGenerator",
            "Report",
            "Priority",
            "ConfirmationRequired",
            "Operation",
            "Manifest",
            "RoleArn",
            "Tags",
          ]),
        ),
        CreateJobRequest.xmlFields([
          "ClientRequestToken",
          "Description",
          "ManifestGenerator",
          "Report",
          "Priority",
          "ConfirmationRequired",
          "Operation",
          "Manifest",
          "RoleArn",
          "Tags",
        ]),
        {
          name: "CreateJobRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: CreateJobRequest,
    output: awsRestXmlDocument("CreateJobResult", CreateJobResult),
    errors: [
      s3ControlErrorBadRequestException,
      s3ControlErrorIdempotencyException,
      s3ControlErrorInternalServiceException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createMultiRegionAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateMultiRegionAccessPoint",
    method: "POST",
    path: "/v20180820/async-requests/mrap/create",
    requestChecksum: {},
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      headers: CreateMultiRegionAccessPointRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        CreateMultiRegionAccessPointRequest.mapFields(
          pick(["Details", "ClientToken"]),
        ),
        CreateMultiRegionAccessPointRequest.xmlFields([
          "Details",
          "ClientToken",
        ]),
        {
          name: "CreateMultiRegionAccessPointRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: CreateMultiRegionAccessPointRequest,
    output: awsRestXmlDocument(
      "CreateMultiRegionAccessPointResult",
      CreateMultiRegionAccessPointResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createStorageLensGroupOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateStorageLensGroup",
    method: "POST",
    path: "/v20180820/storagelensgroup",
    requestFields: {
      headers: CreateStorageLensGroupRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        CreateStorageLensGroupRequest.mapFields(
          pick(["StorageLensGroup", "Tags"]),
        ),
        CreateStorageLensGroupRequest.xmlFields(["StorageLensGroup", "Tags"]),
        {
          name: "CreateStorageLensGroupRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: CreateStorageLensGroupRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessGrantOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessGrant",
    method: "DELETE",
    path: "/v20180820/accessgrantsinstance/grant/:AccessGrantId",
    requestChecksum: {},
    requestFields: {
      params: DeleteAccessGrantRequest.mapFields(pick(["AccessGrantId"])),
      headers: DeleteAccessGrantRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteAccessGrantRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessGrantsInstanceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessGrantsInstance",
    method: "DELETE",
    path: "/v20180820/accessgrantsinstance",
    requestChecksum: {},
    requestFields: {
      headers: DeleteAccessGrantsInstanceRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteAccessGrantsInstanceRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessGrantsInstanceResourcePolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessGrantsInstanceResourcePolicy",
    method: "DELETE",
    path: "/v20180820/accessgrantsinstance/resourcepolicy",
    requestChecksum: {},
    requestFields: {
      headers: DeleteAccessGrantsInstanceResourcePolicyRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteAccessGrantsInstanceResourcePolicyRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessGrantsLocationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessGrantsLocation",
    method: "DELETE",
    path: "/v20180820/accessgrantsinstance/location/:AccessGrantsLocationId",
    requestChecksum: {},
    requestFields: {
      params: DeleteAccessGrantsLocationRequest.mapFields(
        pick(["AccessGrantsLocationId"]),
      ),
      headers: DeleteAccessGrantsLocationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteAccessGrantsLocationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessPoint",
    method: "DELETE",
    path: "/v20180820/accesspoint/:Name",
    requestFields: {
      params: DeleteAccessPointRequest.mapFields(pick(["Name"])),
      headers: DeleteAccessPointRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteAccessPointRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessPointForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessPointForObjectLambda",
    method: "DELETE",
    path: "/v20180820/accesspointforobjectlambda/:Name",
    requestFields: {
      params: DeleteAccessPointForObjectLambdaRequest.mapFields(pick(["Name"])),
      headers: DeleteAccessPointForObjectLambdaRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteAccessPointForObjectLambdaRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessPointPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessPointPolicy",
    method: "DELETE",
    path: "/v20180820/accesspoint/:Name/policy",
    requestFields: {
      params: DeleteAccessPointPolicyRequest.mapFields(pick(["Name"])),
      headers: DeleteAccessPointPolicyRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteAccessPointPolicyRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessPointPolicyForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessPointPolicyForObjectLambda",
    method: "DELETE",
    path: "/v20180820/accesspointforobjectlambda/:Name/policy",
    requestFields: {
      params: DeleteAccessPointPolicyForObjectLambdaRequest.mapFields(
        pick(["Name"]),
      ),
      headers: DeleteAccessPointPolicyForObjectLambdaRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteAccessPointPolicyForObjectLambdaRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessPointScopeOperation = () =>
  ({
    name: "DeleteAccessPointScope",
    method: "DELETE",
    path: "/v20180820/accesspoint/:Name/scope",
    requestFields: {
      params: DeleteAccessPointScopeRequest.mapFields(pick(["Name"])),
      headers: DeleteAccessPointScopeRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteAccessPointScopeRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteBucketOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteBucket",
    method: "DELETE",
    path: "/v20180820/bucket/:Bucket",
    requestFields: {
      params: DeleteBucketRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteBucketRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteBucketLifecycleConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteBucketLifecycleConfiguration",
    method: "DELETE",
    path: "/v20180820/bucket/:Bucket/lifecycleconfiguration",
    requestFields: {
      params: DeleteBucketLifecycleConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: DeleteBucketLifecycleConfigurationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteBucketLifecycleConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteBucketPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteBucketPolicy",
    method: "DELETE",
    path: "/v20180820/bucket/:Bucket/policy",
    requestFields: {
      params: DeleteBucketPolicyRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketPolicyRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteBucketPolicyRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteBucketReplicationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteBucketReplication",
    method: "DELETE",
    path: "/v20180820/bucket/:Bucket/replication",
    requestFields: {
      params: DeleteBucketReplicationRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketReplicationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteBucketReplicationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteBucketTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteBucketTagging",
    method: "DELETE",
    path: "/v20180820/bucket/:Bucket/tagging",
    requestFields: {
      params: DeleteBucketTaggingRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketTaggingRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteBucketTaggingRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteJobTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteJobTagging",
    method: "DELETE",
    path: "/v20180820/jobs/:JobId/tagging",
    requestFields: {
      params: DeleteJobTaggingRequest.mapFields(pick(["JobId"])),
      headers: DeleteJobTaggingRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteJobTaggingRequest,
    output: Empty(200),
    errors: [
      s3ControlErrorInternalServiceException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteMultiRegionAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteMultiRegionAccessPoint",
    method: "POST",
    path: "/v20180820/async-requests/mrap/delete",
    requestChecksum: {},
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      headers: DeleteMultiRegionAccessPointRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        DeleteMultiRegionAccessPointRequest.mapFields(
          pick(["Details", "ClientToken"]),
        ),
        DeleteMultiRegionAccessPointRequest.xmlFields([
          "Details",
          "ClientToken",
        ]),
        {
          name: "DeleteMultiRegionAccessPointRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DeleteMultiRegionAccessPointRequest,
    output: awsRestXmlDocument(
      "DeleteMultiRegionAccessPointResult",
      DeleteMultiRegionAccessPointResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deletePublicAccessBlockOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeletePublicAccessBlock",
    method: "DELETE",
    path: "/v20180820/configuration/publicAccessBlock",
    requestFields: {
      headers: DeletePublicAccessBlockRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeletePublicAccessBlockRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteStorageLensConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteStorageLensConfiguration",
    method: "DELETE",
    path: "/v20180820/storagelens/:ConfigId",
    requestFields: {
      params: DeleteStorageLensConfigurationRequest.mapFields(
        pick(["ConfigId"]),
      ),
      headers: DeleteStorageLensConfigurationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteStorageLensConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteStorageLensConfigurationTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteStorageLensConfigurationTagging",
    method: "DELETE",
    path: "/v20180820/storagelens/:ConfigId/tagging",
    requestFields: {
      params: DeleteStorageLensConfigurationTaggingRequest.mapFields(
        pick(["ConfigId"]),
      ),
      headers: DeleteStorageLensConfigurationTaggingRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteStorageLensConfigurationTaggingRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteStorageLensGroupOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteStorageLensGroup",
    method: "DELETE",
    path: "/v20180820/storagelensgroup/:Name",
    requestFields: {
      params: DeleteStorageLensGroupRequest.mapFields(pick(["Name"])),
      headers: DeleteStorageLensGroupRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DeleteStorageLensGroupRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const describeJobOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DescribeJob",
    method: "GET",
    path: "/v20180820/jobs/:JobId",
    requestFields: {
      params: DescribeJobRequest.mapFields(pick(["JobId"])),
      headers: DescribeJobRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DescribeJobRequest,
    output: awsRestXmlDocument("DescribeJobResult", DescribeJobResult),
    errors: [
      s3ControlErrorBadRequestException,
      s3ControlErrorInternalServiceException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const describeMultiRegionAccessPointOperationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DescribeMultiRegionAccessPointOperation",
    greedyLabelIndex: 3,
    method: "GET",
    path: "/v20180820/async-requests/mrap/:RequestTokenARN",
    requestChecksum: {},
    requestFields: {
      params: DescribeMultiRegionAccessPointOperationRequest.mapFields(
        pick(["RequestTokenARN"]),
      ),
      headers: DescribeMultiRegionAccessPointOperationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DescribeMultiRegionAccessPointOperationRequest,
    output: awsRestXmlDocument(
      "DescribeMultiRegionAccessPointOperationResult",
      DescribeMultiRegionAccessPointOperationResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const dissociateAccessGrantsIdentityCenterOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DissociateAccessGrantsIdentityCenter",
    method: "DELETE",
    path: "/v20180820/accessgrantsinstance/identitycenter",
    requestChecksum: {},
    requestFields: {
      headers: DissociateAccessGrantsIdentityCenterRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: DissociateAccessGrantsIdentityCenterRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessGrantOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessGrant",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/grant/:AccessGrantId",
    requestChecksum: {},
    requestFields: {
      params: GetAccessGrantRequest.mapFields(pick(["AccessGrantId"])),
      headers: GetAccessGrantRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessGrantRequest,
    output: awsRestXmlDocument("GetAccessGrantResult", GetAccessGrantResult),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessGrantsInstanceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessGrantsInstance",
    method: "GET",
    path: "/v20180820/accessgrantsinstance",
    requestChecksum: {},
    requestFields: {
      headers: GetAccessGrantsInstanceRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessGrantsInstanceRequest,
    output: awsRestXmlDocument(
      "GetAccessGrantsInstanceResult",
      GetAccessGrantsInstanceResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessGrantsInstanceForPrefixOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessGrantsInstanceForPrefix",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/prefix",
    requestChecksum: {},
    requestFields: {
      query: GetAccessGrantsInstanceForPrefixRequest.mapFields(
        pick(["S3Prefix"]),
      ).pipe(
        encodeKeys({
          S3Prefix: "s3prefix",
        }),
      ),
      headers: GetAccessGrantsInstanceForPrefixRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessGrantsInstanceForPrefixRequest,
    output: awsRestXmlDocument(
      "GetAccessGrantsInstanceForPrefixResult",
      GetAccessGrantsInstanceForPrefixResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessGrantsInstanceResourcePolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessGrantsInstanceResourcePolicy",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/resourcepolicy",
    requestChecksum: {},
    requestFields: {
      headers: GetAccessGrantsInstanceResourcePolicyRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessGrantsInstanceResourcePolicyRequest,
    output: awsRestXmlDocument(
      "GetAccessGrantsInstanceResourcePolicyResult",
      GetAccessGrantsInstanceResourcePolicyResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessGrantsLocationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessGrantsLocation",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/location/:AccessGrantsLocationId",
    requestChecksum: {},
    requestFields: {
      params: GetAccessGrantsLocationRequest.mapFields(
        pick(["AccessGrantsLocationId"]),
      ),
      headers: GetAccessGrantsLocationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessGrantsLocationRequest,
    output: awsRestXmlDocument(
      "GetAccessGrantsLocationResult",
      GetAccessGrantsLocationResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPoint",
    method: "GET",
    path: "/v20180820/accesspoint/:Name",
    requestFields: {
      params: GetAccessPointRequest.mapFields(pick(["Name"])),
      headers: GetAccessPointRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessPointRequest,
    output: awsRestXmlDocument("GetAccessPointResult", GetAccessPointResult),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointConfigurationForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointConfigurationForObjectLambda",
    method: "GET",
    path: "/v20180820/accesspointforobjectlambda/:Name/configuration",
    requestFields: {
      params: GetAccessPointConfigurationForObjectLambdaRequest.mapFields(
        pick(["Name"]),
      ),
      headers: GetAccessPointConfigurationForObjectLambdaRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessPointConfigurationForObjectLambdaRequest,
    output: awsRestXmlDocument(
      "GetAccessPointConfigurationForObjectLambdaResult",
      GetAccessPointConfigurationForObjectLambdaResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointForObjectLambda",
    method: "GET",
    path: "/v20180820/accesspointforobjectlambda/:Name",
    requestFields: {
      params: GetAccessPointForObjectLambdaRequest.mapFields(pick(["Name"])),
      headers: GetAccessPointForObjectLambdaRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessPointForObjectLambdaRequest,
    output: awsRestXmlDocument(
      "GetAccessPointForObjectLambdaResult",
      GetAccessPointForObjectLambdaResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointPolicy",
    method: "GET",
    path: "/v20180820/accesspoint/:Name/policy",
    requestFields: {
      params: GetAccessPointPolicyRequest.mapFields(pick(["Name"])),
      headers: GetAccessPointPolicyRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessPointPolicyRequest,
    output: awsRestXmlDocument(
      "GetAccessPointPolicyResult",
      GetAccessPointPolicyResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointPolicyForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointPolicyForObjectLambda",
    method: "GET",
    path: "/v20180820/accesspointforobjectlambda/:Name/policy",
    requestFields: {
      params: GetAccessPointPolicyForObjectLambdaRequest.mapFields(
        pick(["Name"]),
      ),
      headers: GetAccessPointPolicyForObjectLambdaRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessPointPolicyForObjectLambdaRequest,
    output: awsRestXmlDocument(
      "GetAccessPointPolicyForObjectLambdaResult",
      GetAccessPointPolicyForObjectLambdaResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointPolicyStatusOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointPolicyStatus",
    method: "GET",
    path: "/v20180820/accesspoint/:Name/policyStatus",
    requestFields: {
      params: GetAccessPointPolicyStatusRequest.mapFields(pick(["Name"])),
      headers: GetAccessPointPolicyStatusRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessPointPolicyStatusRequest,
    output: awsRestXmlDocument(
      "GetAccessPointPolicyStatusResult",
      GetAccessPointPolicyStatusResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointPolicyStatusForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointPolicyStatusForObjectLambda",
    method: "GET",
    path: "/v20180820/accesspointforobjectlambda/:Name/policyStatus",
    requestFields: {
      params: GetAccessPointPolicyStatusForObjectLambdaRequest.mapFields(
        pick(["Name"]),
      ),
      headers: GetAccessPointPolicyStatusForObjectLambdaRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessPointPolicyStatusForObjectLambdaRequest,
    output: awsRestXmlDocument(
      "GetAccessPointPolicyStatusForObjectLambdaResult",
      GetAccessPointPolicyStatusForObjectLambdaResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointScopeOperation = () =>
  ({
    name: "GetAccessPointScope",
    method: "GET",
    path: "/v20180820/accesspoint/:Name/scope",
    requestFields: {
      params: GetAccessPointScopeRequest.mapFields(pick(["Name"])),
      headers: GetAccessPointScopeRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccessPointScopeRequest,
    output: awsRestXmlDocument(
      "GetAccessPointScopeResult",
      GetAccessPointScopeResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucket",
    method: "GET",
    path: "/v20180820/bucket/:Bucket",
    requestFields: {
      params: GetBucketRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetBucketRequest,
    output: awsRestXmlDocument("GetBucketResult", GetBucketResult),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketLifecycleConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucketLifecycleConfiguration",
    method: "GET",
    path: "/v20180820/bucket/:Bucket/lifecycleconfiguration",
    requestFields: {
      params: GetBucketLifecycleConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: GetBucketLifecycleConfigurationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetBucketLifecycleConfigurationRequest,
    output: awsRestXmlDocument(
      "GetBucketLifecycleConfigurationResult",
      GetBucketLifecycleConfigurationResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucketPolicy",
    method: "GET",
    path: "/v20180820/bucket/:Bucket/policy",
    requestFields: {
      params: GetBucketPolicyRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketPolicyRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetBucketPolicyRequest,
    output: awsRestXmlDocument("GetBucketPolicyResult", GetBucketPolicyResult),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketReplicationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucketReplication",
    method: "GET",
    path: "/v20180820/bucket/:Bucket/replication",
    requestFields: {
      params: GetBucketReplicationRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketReplicationRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetBucketReplicationRequest,
    output: awsRestXmlDocument(
      "GetBucketReplicationResult",
      GetBucketReplicationResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucketTagging",
    method: "GET",
    path: "/v20180820/bucket/:Bucket/tagging",
    requestFields: {
      params: GetBucketTaggingRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketTaggingRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetBucketTaggingRequest,
    output: awsRestXmlDocument(
      "GetBucketTaggingResult",
      GetBucketTaggingResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketVersioningOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucketVersioning",
    method: "GET",
    path: "/v20180820/bucket/:Bucket/versioning",
    requestFields: {
      params: GetBucketVersioningRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketVersioningRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetBucketVersioningRequest,
    output: awsRestXmlDocument(
      "GetBucketVersioningResult",
      GetBucketVersioningResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getDataAccessOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetDataAccess",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/dataaccess",
    requestChecksum: {},
    requestFields: {
      query: GetDataAccessRequest.mapFields(
        pick([
          "Target",
          "Permission",
          "TargetType",
          "InstanceScope",
          "DurationSeconds",
          "Privilege",
          "AuditContext",
        ]),
      ).pipe(
        encodeKeys({
          Target: "target",
          Permission: "permission",
          TargetType: "targetType",
          InstanceScope: "instanceScope",
          DurationSeconds: "durationSeconds",
          Privilege: "privilege",
          AuditContext: "auditContext",
        }),
      ),
      headers: GetDataAccessRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetDataAccessRequest,
    output: awsRestXmlDocument("GetDataAccessResult", GetDataAccessResult),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getJobTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetJobTagging",
    method: "GET",
    path: "/v20180820/jobs/:JobId/tagging",
    requestFields: {
      params: GetJobTaggingRequest.mapFields(pick(["JobId"])),
      headers: GetJobTaggingRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetJobTaggingRequest,
    output: awsRestXmlDocument("GetJobTaggingResult", GetJobTaggingResult),
    errors: [
      s3ControlErrorInternalServiceException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getMultiRegionAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetMultiRegionAccessPoint",
    greedyLabelIndex: 3,
    method: "GET",
    path: "/v20180820/mrap/instances/:Name",
    requestChecksum: {},
    requestFields: {
      params: GetMultiRegionAccessPointRequest.mapFields(pick(["Name"])),
      headers: GetMultiRegionAccessPointRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetMultiRegionAccessPointRequest,
    output: awsRestXmlDocument(
      "GetMultiRegionAccessPointResult",
      GetMultiRegionAccessPointResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getMultiRegionAccessPointPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetMultiRegionAccessPointPolicy",
    greedyLabelIndex: 3,
    method: "GET",
    path: "/v20180820/mrap/instances/:Name/policy",
    requestChecksum: {},
    requestFields: {
      params: GetMultiRegionAccessPointPolicyRequest.mapFields(pick(["Name"])),
      headers: GetMultiRegionAccessPointPolicyRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetMultiRegionAccessPointPolicyRequest,
    output: awsRestXmlDocument(
      "GetMultiRegionAccessPointPolicyResult",
      GetMultiRegionAccessPointPolicyResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getMultiRegionAccessPointPolicyStatusOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetMultiRegionAccessPointPolicyStatus",
    greedyLabelIndex: 3,
    method: "GET",
    path: "/v20180820/mrap/instances/:Name/policystatus",
    requestChecksum: {},
    requestFields: {
      params: GetMultiRegionAccessPointPolicyStatusRequest.mapFields(
        pick(["Name"]),
      ),
      headers: GetMultiRegionAccessPointPolicyStatusRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetMultiRegionAccessPointPolicyStatusRequest,
    output: awsRestXmlDocument(
      "GetMultiRegionAccessPointPolicyStatusResult",
      GetMultiRegionAccessPointPolicyStatusResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getMultiRegionAccessPointRoutesOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetMultiRegionAccessPointRoutes",
    greedyLabelIndex: 3,
    method: "GET",
    path: "/v20180820/mrap/instances/:Mrap/routes",
    requestChecksum: {},
    requestFields: {
      params: GetMultiRegionAccessPointRoutesRequest.mapFields(pick(["Mrap"])),
      headers: GetMultiRegionAccessPointRoutesRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetMultiRegionAccessPointRoutesRequest,
    output: awsRestXmlDocument(
      "GetMultiRegionAccessPointRoutesResult",
      GetMultiRegionAccessPointRoutesResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getPublicAccessBlockOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetPublicAccessBlock",
    method: "GET",
    path: "/v20180820/configuration/publicAccessBlock",
    requestFields: {
      headers: GetPublicAccessBlockRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetPublicAccessBlockRequest,
    output: awsRestXmlPayload(
      "PublicAccessBlockConfiguration",
      "PublicAccessBlockConfiguration",
      GetPublicAccessBlockOutput.mapFields(
        pick(["PublicAccessBlockConfiguration"]),
      ),
      false,
    ),
    errors: [s3ControlErrorNoSuchPublicAccessBlockConfiguration],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getStorageLensConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetStorageLensConfiguration",
    method: "GET",
    path: "/v20180820/storagelens/:ConfigId",
    requestFields: {
      params: GetStorageLensConfigurationRequest.mapFields(pick(["ConfigId"])),
      headers: GetStorageLensConfigurationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetStorageLensConfigurationRequest,
    output: awsRestXmlPayload(
      "StorageLensConfiguration",
      "StorageLensConfiguration",
      GetStorageLensConfigurationResult.mapFields(
        pick(["StorageLensConfiguration"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getStorageLensConfigurationTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetStorageLensConfigurationTagging",
    method: "GET",
    path: "/v20180820/storagelens/:ConfigId/tagging",
    requestFields: {
      params: GetStorageLensConfigurationTaggingRequest.mapFields(
        pick(["ConfigId"]),
      ),
      headers: GetStorageLensConfigurationTaggingRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetStorageLensConfigurationTaggingRequest,
    output: awsRestXmlDocument(
      "GetStorageLensConfigurationTaggingResult",
      GetStorageLensConfigurationTaggingResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getStorageLensGroupOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetStorageLensGroup",
    method: "GET",
    path: "/v20180820/storagelensgroup/:Name",
    requestFields: {
      params: GetStorageLensGroupRequest.mapFields(pick(["Name"])),
      headers: GetStorageLensGroupRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetStorageLensGroupRequest,
    output: awsRestXmlPayload(
      "StorageLensGroup",
      "StorageLensGroup",
      GetStorageLensGroupResult.mapFields(pick(["StorageLensGroup"])),
      false,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessGrantsOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListAccessGrants",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/grants",
    requestChecksum: {},
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListAccessGrantsRequest.mapFields(
        pick([
          "GrantScope",
          "GranteeType",
          "ApplicationArn",
          "NextToken",
          "MaxResults",
          "Permission",
          "GranteeIdentifier",
        ]),
      ).pipe(
        encodeKeys({
          GrantScope: "grantscope",
          GranteeType: "granteetype",
          ApplicationArn: "application_arn",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          Permission: "permission",
          GranteeIdentifier: "granteeidentifier",
        }),
      ),
      headers: ListAccessGrantsRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListAccessGrantsRequest,
    output: awsRestXmlDocument(
      "ListAccessGrantsResult",
      ListAccessGrantsResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessGrantsInstancesOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListAccessGrantsInstances",
    method: "GET",
    path: "/v20180820/accessgrantsinstances",
    requestChecksum: {},
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListAccessGrantsInstancesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      headers: ListAccessGrantsInstancesRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListAccessGrantsInstancesRequest,
    output: awsRestXmlDocument(
      "ListAccessGrantsInstancesResult",
      ListAccessGrantsInstancesResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessGrantsLocationsOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListAccessGrantsLocations",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/locations",
    requestChecksum: {},
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListAccessGrantsLocationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "LocationScope"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          LocationScope: "locationscope",
        }),
      ),
      headers: ListAccessGrantsLocationsRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListAccessGrantsLocationsRequest,
    output: awsRestXmlDocument(
      "ListAccessGrantsLocationsResult",
      ListAccessGrantsLocationsResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessPointsOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListAccessPoints",
    method: "GET",
    path: "/v20180820/accesspoint",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListAccessPointsRequest.mapFields(
        pick([
          "NextToken",
          "Bucket",
          "MaxResults",
          "DataSourceType",
          "DataSourceId",
        ]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          Bucket: "bucket",
          MaxResults: "maxResults",
          DataSourceType: "dataSourceType",
          DataSourceId: "dataSourceId",
        }),
      ),
      headers: ListAccessPointsRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListAccessPointsRequest,
    output: awsRestXmlDocument(
      "ListAccessPointsResult",
      ListAccessPointsResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessPointsForDirectoryBucketsOperation = () =>
  ({
    name: "ListAccessPointsForDirectoryBuckets",
    method: "GET",
    path: "/v20180820/accesspointfordirectory",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListAccessPointsForDirectoryBucketsRequest.mapFields(
        pick(["NextToken", "MaxResults", "DirectoryBucket"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          DirectoryBucket: "directoryBucket",
        }),
      ),
      headers: ListAccessPointsForDirectoryBucketsRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListAccessPointsForDirectoryBucketsRequest,
    output: awsRestXmlDocument(
      "ListAccessPointsForDirectoryBucketsResult",
      ListAccessPointsForDirectoryBucketsResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessPointsForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListAccessPointsForObjectLambda",
    method: "GET",
    path: "/v20180820/accesspointforobjectlambda",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListAccessPointsForObjectLambdaRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      headers: ListAccessPointsForObjectLambdaRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListAccessPointsForObjectLambdaRequest,
    output: awsRestXmlDocument(
      "ListAccessPointsForObjectLambdaResult",
      ListAccessPointsForObjectLambdaResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listCallerAccessGrantsOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListCallerAccessGrants",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/caller/grants",
    requestChecksum: {},
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListCallerAccessGrantsRequest.mapFields(
        pick([
          "GrantScope",
          "NextToken",
          "MaxResults",
          "AllowedByApplication",
          "InstanceScope",
        ]),
      ).pipe(
        encodeKeys({
          GrantScope: "grantscope",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          AllowedByApplication: "allowedByApplication",
          InstanceScope: "instanceScope",
        }),
      ),
      headers: ListCallerAccessGrantsRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListCallerAccessGrantsRequest,
    output: awsRestXmlDocument(
      "ListCallerAccessGrantsResult",
      ListCallerAccessGrantsResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listJobsOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListJobs",
    method: "GET",
    path: "/v20180820/jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListJobsRequest.mapFields(
        pick(["NextToken", "JobStatuses", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          JobStatuses: "jobStatuses",
          MaxResults: "maxResults",
        }),
      ),
      headers: ListJobsRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListJobsRequest,
    output: awsRestXmlDocument("ListJobsResult", ListJobsResult),
    errors: [
      s3ControlErrorInternalServiceException,
      s3ControlErrorInvalidNextTokenException,
      s3ControlErrorInvalidRequestException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listMultiRegionAccessPointsOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListMultiRegionAccessPoints",
    method: "GET",
    path: "/v20180820/mrap/instances",
    requestChecksum: {},
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListMultiRegionAccessPointsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      headers: ListMultiRegionAccessPointsRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListMultiRegionAccessPointsRequest,
    output: awsRestXmlDocument(
      "ListMultiRegionAccessPointsResult",
      ListMultiRegionAccessPointsResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listRegionalBucketsOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListRegionalBuckets",
    method: "GET",
    path: "/v20180820/bucket",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListRegionalBucketsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      headers: ListRegionalBucketsRequest.mapFields(
        pick(["OutpostId", "AccountId"]),
      ).pipe(
        encodeKeys({
          OutpostId: "x-amz-outpost-id",
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListRegionalBucketsRequest,
    output: awsRestXmlDocument(
      "ListRegionalBucketsResult",
      ListRegionalBucketsResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listStorageLensConfigurationsOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListStorageLensConfigurations",
    method: "GET",
    path: "/v20180820/storagelens",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListStorageLensConfigurationsRequest.mapFields(
        pick(["NextToken"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
        }),
      ),
      headers: ListStorageLensConfigurationsRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListStorageLensConfigurationsRequest,
    output: awsRestXmlDocument(
      "ListStorageLensConfigurationResult",
      ListStorageLensConfigurationsResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listStorageLensGroupsOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListStorageLensGroups",
    method: "GET",
    path: "/v20180820/storagelensgroup",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListStorageLensGroupsRequest.mapFields(pick(["NextToken"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
        }),
      ),
      headers: ListStorageLensGroupsRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListStorageLensGroupsRequest,
    output: awsRestXmlDocument(
      "ListStorageLensGroupsResult",
      ListStorageLensGroupsResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListTagsForResource",
    greedyLabelIndex: 2,
    method: "GET",
    path: "/v20180820/tags/:ResourceArn",
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
      headers: ListTagsForResourceRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListTagsForResourceRequest,
    output: awsRestXmlDocument(
      "ListTagsForResourceResult",
      ListTagsForResourceResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putAccessGrantsInstanceResourcePolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutAccessGrantsInstanceResourcePolicy",
    method: "PUT",
    path: "/v20180820/accessgrantsinstance/resourcepolicy",
    requestChecksum: {},
    requestFields: {
      headers: PutAccessGrantsInstanceResourcePolicyRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutAccessGrantsInstanceResourcePolicyRequest.mapFields(
          pick(["Policy", "Organization"]),
        ),
        PutAccessGrantsInstanceResourcePolicyRequest.xmlFields([
          "Policy",
          "Organization",
        ]),
        {
          name: "PutAccessGrantsInstanceResourcePolicyRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: PutAccessGrantsInstanceResourcePolicyRequest,
    output: awsRestXmlDocument(
      "PutAccessGrantsInstanceResourcePolicyResult",
      PutAccessGrantsInstanceResourcePolicyResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putAccessPointConfigurationForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutAccessPointConfigurationForObjectLambda",
    method: "PUT",
    path: "/v20180820/accesspointforobjectlambda/:Name/configuration",
    requestFields: {
      params: PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
        pick(["Name"]),
      ),
      headers: PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
          pick(["Configuration"]),
        ),
        PutAccessPointConfigurationForObjectLambdaRequest.xmlFields([
          "Configuration",
        ]),
        {
          name: "PutAccessPointConfigurationForObjectLambdaRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutAccessPointConfigurationForObjectLambdaRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putAccessPointPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutAccessPointPolicy",
    method: "PUT",
    path: "/v20180820/accesspoint/:Name/policy",
    requestFields: {
      params: PutAccessPointPolicyRequest.mapFields(pick(["Name"])),
      headers: PutAccessPointPolicyRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutAccessPointPolicyRequest.mapFields(pick(["Policy"])),
        PutAccessPointPolicyRequest.xmlFields(["Policy"]),
        {
          name: "PutAccessPointPolicyRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutAccessPointPolicyRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putAccessPointPolicyForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutAccessPointPolicyForObjectLambda",
    method: "PUT",
    path: "/v20180820/accesspointforobjectlambda/:Name/policy",
    requestFields: {
      params: PutAccessPointPolicyForObjectLambdaRequest.mapFields(
        pick(["Name"]),
      ),
      headers: PutAccessPointPolicyForObjectLambdaRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutAccessPointPolicyForObjectLambdaRequest.mapFields(pick(["Policy"])),
        PutAccessPointPolicyForObjectLambdaRequest.xmlFields(["Policy"]),
        {
          name: "PutAccessPointPolicyForObjectLambdaRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutAccessPointPolicyForObjectLambdaRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putAccessPointScopeOperation = () =>
  ({
    name: "PutAccessPointScope",
    method: "PUT",
    path: "/v20180820/accesspoint/:Name/scope",
    requestFields: {
      params: PutAccessPointScopeRequest.mapFields(pick(["Name"])),
      headers: PutAccessPointScopeRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutAccessPointScopeRequest.mapFields(pick(["Scope"])),
        PutAccessPointScopeRequest.xmlFields(["Scope"]),
        {
          name: "PutAccessPointScopeRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutAccessPointScopeRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putBucketLifecycleConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutBucketLifecycleConfiguration",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket/lifecycleconfiguration",
    requestChecksum: {},
    requestFields: {
      params: PutBucketLifecycleConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: PutBucketLifecycleConfigurationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketLifecycleConfigurationRequest.mapFields(
          pick(["LifecycleConfiguration"]),
        ),
        PutBucketLifecycleConfigurationRequest.fields.LifecycleConfiguration,
        {
          name: "LifecycleConfiguration",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
        (value) => value.LifecycleConfiguration,
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutBucketLifecycleConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putBucketPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutBucketPolicy",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket/policy",
    requestChecksum: {},
    requestFields: {
      params: PutBucketPolicyRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketPolicyRequest.mapFields(
        pick(["ConfirmRemoveSelfBucketAccess", "AccountId"]),
      ).pipe(
        encodeKeys({
          ConfirmRemoveSelfBucketAccess:
            "x-amz-confirm-remove-self-bucket-access",
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketPolicyRequest.mapFields(pick(["Policy"])),
        PutBucketPolicyRequest.xmlFields(["Policy"]),
        {
          name: "PutBucketPolicyRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutBucketPolicyRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putBucketReplicationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutBucketReplication",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket/replication",
    requestChecksum: {},
    requestFields: {
      params: PutBucketReplicationRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketReplicationRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketReplicationRequest.mapFields(
          pick(["ReplicationConfiguration"]),
        ),
        PutBucketReplicationRequest.fields.ReplicationConfiguration,
        {
          name: "ReplicationConfiguration",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
        (value) => value.ReplicationConfiguration,
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutBucketReplicationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putBucketTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutBucketTagging",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket/tagging",
    requestChecksum: {},
    requestFields: {
      params: PutBucketTaggingRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketTaggingRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketTaggingRequest.mapFields(pick(["Tagging"])),
        PutBucketTaggingRequest.fields.Tagging,
        {
          name: "Tagging",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
        (value) => value.Tagging,
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutBucketTaggingRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putBucketVersioningOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutBucketVersioning",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket/versioning",
    requestChecksum: {},
    requestFields: {
      params: PutBucketVersioningRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketVersioningRequest.mapFields(
        pick(["AccountId", "MFA"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
          MFA: "x-amz-mfa",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketVersioningRequest.mapFields(pick(["VersioningConfiguration"])),
        PutBucketVersioningRequest.fields.VersioningConfiguration,
        {
          name: "VersioningConfiguration",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
        (value) => value.VersioningConfiguration,
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutBucketVersioningRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putJobTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutJobTagging",
    method: "PUT",
    path: "/v20180820/jobs/:JobId/tagging",
    requestFields: {
      params: PutJobTaggingRequest.mapFields(pick(["JobId"])),
      headers: PutJobTaggingRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutJobTaggingRequest.mapFields(pick(["Tags"])),
        PutJobTaggingRequest.xmlFields(["Tags"]),
        {
          name: "PutJobTaggingRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutJobTaggingRequest,
    output: Empty(200),
    errors: [
      s3ControlErrorInternalServiceException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
      s3ControlErrorTooManyTagsException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putMultiRegionAccessPointPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutMultiRegionAccessPointPolicy",
    method: "POST",
    path: "/v20180820/async-requests/mrap/put-policy",
    requestChecksum: {},
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      headers: PutMultiRegionAccessPointPolicyRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutMultiRegionAccessPointPolicyRequest.mapFields(
          pick(["Details", "ClientToken"]),
        ),
        PutMultiRegionAccessPointPolicyRequest.xmlFields([
          "Details",
          "ClientToken",
        ]),
        {
          name: "PutMultiRegionAccessPointPolicyRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: PutMultiRegionAccessPointPolicyRequest,
    output: awsRestXmlDocument(
      "PutMultiRegionAccessPointPolicyResult",
      PutMultiRegionAccessPointPolicyResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putPublicAccessBlockOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutPublicAccessBlock",
    method: "PUT",
    path: "/v20180820/configuration/publicAccessBlock",
    requestFields: {
      headers: PutPublicAccessBlockRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutPublicAccessBlockRequest.mapFields(
          pick(["PublicAccessBlockConfiguration"]),
        ),
        PutPublicAccessBlockRequest.fields.PublicAccessBlockConfiguration,
        {
          name: "PublicAccessBlockConfiguration",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
        (value) => value.PublicAccessBlockConfiguration,
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutPublicAccessBlockRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putStorageLensConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutStorageLensConfiguration",
    method: "PUT",
    path: "/v20180820/storagelens/:ConfigId",
    requestFields: {
      params: PutStorageLensConfigurationRequest.mapFields(pick(["ConfigId"])),
      headers: PutStorageLensConfigurationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutStorageLensConfigurationRequest.mapFields(
          pick(["StorageLensConfiguration", "Tags"]),
        ),
        PutStorageLensConfigurationRequest.xmlFields([
          "StorageLensConfiguration",
          "Tags",
        ]),
        {
          name: "PutStorageLensConfigurationRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutStorageLensConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const putStorageLensConfigurationTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutStorageLensConfigurationTagging",
    method: "PUT",
    path: "/v20180820/storagelens/:ConfigId/tagging",
    requestFields: {
      params: PutStorageLensConfigurationTaggingRequest.mapFields(
        pick(["ConfigId"]),
      ),
      headers: PutStorageLensConfigurationTaggingRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        PutStorageLensConfigurationTaggingRequest.mapFields(pick(["Tags"])),
        PutStorageLensConfigurationTaggingRequest.xmlFields(["Tags"]),
        {
          name: "PutStorageLensConfigurationTaggingRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: PutStorageLensConfigurationTaggingRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const submitMultiRegionAccessPointRoutesOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "SubmitMultiRegionAccessPointRoutes",
    greedyLabelIndex: 3,
    method: "PATCH",
    path: "/v20180820/mrap/instances/:Mrap/routes",
    requestChecksum: {},
    requestFields: {
      params: SubmitMultiRegionAccessPointRoutesRequest.mapFields(
        pick(["Mrap"]),
      ),
      headers: SubmitMultiRegionAccessPointRoutesRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        SubmitMultiRegionAccessPointRoutesRequest.mapFields(
          pick(["RouteUpdates"]),
        ),
        SubmitMultiRegionAccessPointRoutesRequest.xmlFields(["RouteUpdates"]),
        {
          name: "SubmitMultiRegionAccessPointRoutesRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: SubmitMultiRegionAccessPointRoutesRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const tagResourceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "TagResource",
    greedyLabelIndex: 2,
    method: "POST",
    path: "/v20180820/tags/:ResourceArn",
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      headers: TagResourceRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        TagResourceRequest.mapFields(pick(["Tags"])),
        TagResourceRequest.xmlFields(["Tags"]),
        {
          name: "TagResourceRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: TagResourceRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const untagResourceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "UntagResource",
    greedyLabelIndex: 2,
    method: "DELETE",
    path: "/v20180820/tags/:ResourceArn",
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
      headers: UntagResourceRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateAccessGrantsLocationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "UpdateAccessGrantsLocation",
    method: "PUT",
    path: "/v20180820/accessgrantsinstance/location/:AccessGrantsLocationId",
    requestChecksum: {},
    requestFields: {
      params: UpdateAccessGrantsLocationRequest.mapFields(
        pick(["AccessGrantsLocationId"]),
      ),
      headers: UpdateAccessGrantsLocationRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateAccessGrantsLocationRequest.mapFields(pick(["IAMRoleArn"])),
        UpdateAccessGrantsLocationRequest.xmlFields(["IAMRoleArn"]),
        {
          name: "UpdateAccessGrantsLocationRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: UpdateAccessGrantsLocationRequest,
    output: awsRestXmlDocument(
      "UpdateAccessGrantsLocationResult",
      UpdateAccessGrantsLocationResult,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateJobPriorityOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "UpdateJobPriority",
    method: "POST",
    path: "/v20180820/jobs/:JobId/priority",
    requestFields: {
      params: UpdateJobPriorityRequest.mapFields(pick(["JobId"])),
      query: UpdateJobPriorityRequest.mapFields(pick(["Priority"])).pipe(
        encodeKeys({
          Priority: "priority",
        }),
      ),
      headers: UpdateJobPriorityRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: UpdateJobPriorityRequest,
    output: awsRestXmlDocument(
      "UpdateJobPriorityResult",
      UpdateJobPriorityResult,
    ),
    errors: [
      s3ControlErrorBadRequestException,
      s3ControlErrorInternalServiceException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateJobStatusOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "UpdateJobStatus",
    method: "POST",
    path: "/v20180820/jobs/:JobId/status",
    requestFields: {
      params: UpdateJobStatusRequest.mapFields(pick(["JobId"])),
      query: UpdateJobStatusRequest.mapFields(
        pick(["StatusUpdateReason", "RequestedJobStatus"]),
      ).pipe(
        encodeKeys({
          StatusUpdateReason: "statusUpdateReason",
          RequestedJobStatus: "requestedJobStatus",
        }),
      ),
      headers: UpdateJobStatusRequest.mapFields(pick(["AccountId"])).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: UpdateJobStatusRequest,
    output: awsRestXmlDocument("UpdateJobStatusResult", UpdateJobStatusResult),
    errors: [
      s3ControlErrorBadRequestException,
      s3ControlErrorInternalServiceException,
      s3ControlErrorJobStatusException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateStorageLensGroupOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "UpdateStorageLensGroup",
    method: "PUT",
    path: "/v20180820/storagelensgroup/:Name",
    requestFields: {
      params: UpdateStorageLensGroupRequest.mapFields(pick(["Name"])),
      headers: UpdateStorageLensGroupRequest.mapFields(
        pick(["AccountId"]),
      ).pipe(
        encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateStorageLensGroupRequest.mapFields(pick(["StorageLensGroup"])),
        UpdateStorageLensGroupRequest.xmlFields(["StorageLensGroup"]),
        {
          name: "UpdateStorageLensGroupRequest",
          namespace: {
            uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: [200, 204],
    },
    input: UpdateStorageLensGroupRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

/** Associate your S3 Access Grants instance with an Amazon Web Services IAM Identity Center instance. IAM Identity Center instances, including new ones, use the legacy experience until you turn on the simplified experience for trusted identity propagation. You need this association only if your instance uses the legacy experience. If your instance uses the simplified experience, or if your users sign in through IAM federation, you don't need an association. Success means AWS accepted the request. */
export const makeAssociateAccessGrantsIdentityCenter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      associateAccessGrantsIdentityCenterOperation(),
    ),
  );

/** Creates an access grant that gives a grantee access to your S3 data. The grantee can be an IAM user or role, a directory user or group, or an attribute. Before you can create a grant, you must have an S3 Access Grants instance in the same Region as the S3 data. You can create an S3 Access Grants instance using the CreateAccessGrantsInstance. You must also have registered at least one S3 data location in your S3 Access Grants instance using CreateAccessGrantsLocation. */
export const makeCreateAccessGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(createAccessGrantOperation()),
  );

/** Creates an S3 Access Grants instance, which serves as a logical grouping for access grants. You can create one S3 Access Grants instance per Region per account. */
export const makeCreateAccessGrantsInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      createAccessGrantsInstanceOperation(),
    ),
  );

/** The S3 data location that you would like to register in your S3 Access Grants instance. Your S3 data must be in the same Region as your S3 Access Grants instance. The location can be one of the following: */
export const makeCreateAccessGrantsLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      createAccessGrantsLocationOperation(),
    ),
  );

/** Creates an access point and associates it to a specified bucket. For more information, see Managing access to shared datasets with access points or Managing access to shared datasets in directory buckets with access points in the Amazon S3 User Guide. */
export const makeCreateAccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(createAccessPointOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeCreateAccessPointForObjectLambda = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      createAccessPointForObjectLambdaOperation(),
    ),
  );

/** This action creates an Amazon S3 on Outposts bucket. To create an S3 bucket, see Create Bucket in the Amazon S3 API Reference. */
export const makeCreateBucket = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute2)(createBucketOperation()),
  );

/** This operation creates an S3 Batch Operations job. */
export const makeCreateJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(createJobOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeCreateMultiRegionAccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      createMultiRegionAccessPointOperation(),
    ),
  );

/** Creates a new S3 Storage Lens group and associates it with the specified Amazon Web Services account ID. An S3 Storage Lens group is a custom grouping of objects based on prefix, suffix, object tags, object size, object age, or a combination of these filters. For each Storage Lens group that you’ve created, you can also optionally add Amazon Web Services resource tags. For more information about S3 Storage Lens groups, see Working with S3 Storage Lens groups. Success means AWS accepted the request. */
export const makeCreateStorageLensGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      createStorageLensGroupOperation(),
    ),
  );

/** Deletes the access grant from the S3 Access Grants instance. You cannot undo an access grant deletion and the grantee will no longer have access to the S3 data. Success means AWS accepted the request. */
export const makeDeleteAccessGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteAccessGrantOperation()),
  );

/** Deletes your S3 Access Grants instance. You must first delete the access grants and locations before S3 Access Grants can delete the instance. See DeleteAccessGrant and DeleteAccessGrantsLocation. If you have associated an IAM Identity Center instance with your S3 Access Grants instance, you must first dissassociate the Identity Center instance from the S3 Access Grants instance before you can delete the S3 Access Grants instance. See AssociateAccessGrantsIdentityCenter and DissociateAccessGrantsIdentityCenter. Success means AWS accepted the request. */
export const makeDeleteAccessGrantsInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessGrantsInstanceOperation(),
    ),
  );

/** Deletes the resource policy of the S3 Access Grants instance. The resource policy is used to manage cross-account access to your S3 Access Grants instance. By deleting the resource policy, you delete any cross-account permissions to your S3 Access Grants instance. Success means AWS accepted the request. */
export const makeDeleteAccessGrantsInstanceResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessGrantsInstanceResourcePolicyOperation(),
    ),
  );

/** Deregisters a location from your S3 Access Grants instance. You can only delete a location registration from an S3 Access Grants instance if there are no grants associated with this location. See Delete a grant for information on how to delete grants. You need to have at least one registered location in your S3 Access Grants instance in order to create access grants. Success means AWS accepted the request. */
export const makeDeleteAccessGrantsLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessGrantsLocationOperation(),
    ),
  );

/** Deletes the specified access point. Success means AWS accepted the request. */
export const makeDeleteAccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteAccessPointOperation()),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makeDeleteAccessPointForObjectLambda = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessPointForObjectLambdaOperation(),
    ),
  );

/** Deletes the access point policy for the specified access point. Success means AWS accepted the request. */
export const makeDeleteAccessPointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessPointPolicyOperation(),
    ),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makeDeleteAccessPointPolicyForObjectLambda = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessPointPolicyForObjectLambdaOperation(),
    ),
  );

/** Deletes an existing access point scope for a directory bucket. Success means AWS accepted the request. */
export const makeDeleteAccessPointScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute3)(
      deleteAccessPointScopeOperation(),
    ),
  );

/** This action deletes an Amazon S3 on Outposts bucket. To delete an S3 bucket, see DeleteBucket in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makeDeleteBucket = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteBucketOperation()),
  );

/** This action deletes an Amazon S3 on Outposts bucket's lifecycle configuration. To delete an S3 bucket's lifecycle configuration, see DeleteBucketLifecycle in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makeDeleteBucketLifecycleConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteBucketLifecycleConfigurationOperation(),
    ),
  );

/** This action deletes an Amazon S3 on Outposts bucket policy. To delete an S3 bucket policy, see DeleteBucketPolicy in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makeDeleteBucketPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteBucketPolicyOperation()),
  );

/** This operation deletes an Amazon S3 on Outposts bucket's replication configuration. To delete an S3 bucket's replication configuration, see DeleteBucketReplication in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makeDeleteBucketReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteBucketReplicationOperation(),
    ),
  );

/** This action deletes an Amazon S3 on Outposts bucket's tags. To delete an S3 bucket tags, see DeleteBucketTagging in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makeDeleteBucketTagging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteBucketTaggingOperation()),
  );

/** Removes the entire tag set from the specified S3 Batch Operations job. */
export const makeDeleteJobTagging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteJobTaggingOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeDeleteMultiRegionAccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteMultiRegionAccessPointOperation(),
    ),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makeDeletePublicAccessBlock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deletePublicAccessBlockOperation(),
    ),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makeDeleteStorageLensConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteStorageLensConfigurationOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeDeleteStorageLensConfigurationTagging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteStorageLensConfigurationTaggingOperation(),
    ),
  );

/** Deletes an existing S3 Storage Lens group. Success means AWS accepted the request. */
export const makeDeleteStorageLensGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteStorageLensGroupOperation(),
    ),
  );

/** Retrieves the configuration parameters and status for a Batch Operations job. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
export const makeDescribeJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(describeJobOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeDescribeMultiRegionAccessPointOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      describeMultiRegionAccessPointOperationOperation(),
    ),
  );

/** Dissociates the Amazon Web Services IAM Identity Center instance from the S3 Access Grants instance. Success means AWS accepted the request. */
export const makeDissociateAccessGrantsIdentityCenter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      dissociateAccessGrantsIdentityCenterOperation(),
    ),
  );

/** Get the details of an access grant from your S3 Access Grants instance. */
export const makeGetAccessGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getAccessGrantOperation()),
  );

/** Retrieves the S3 Access Grants instance for a Region in your account. */
export const makeGetAccessGrantsInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessGrantsInstanceOperation(),
    ),
  );

/** Retrieve the S3 Access Grants instance that contains a particular prefix. */
export const makeGetAccessGrantsInstanceForPrefix = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessGrantsInstanceForPrefixOperation(),
    ),
  );

/** Returns the resource policy of the S3 Access Grants instance. */
export const makeGetAccessGrantsInstanceResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessGrantsInstanceResourcePolicyOperation(),
    ),
  );

/** Retrieves the details of a particular location registered in your S3 Access Grants instance. */
export const makeGetAccessGrantsLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessGrantsLocationOperation(),
    ),
  );

/** Returns configuration information about the specified access point. */
export const makeGetAccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getAccessPointOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeGetAccessPointConfigurationForObjectLambda = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessPointConfigurationForObjectLambdaOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetAccessPointForObjectLambda = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessPointForObjectLambdaOperation(),
    ),
  );

/** Returns the access point policy associated with the specified access point. */
export const makeGetAccessPointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getAccessPointPolicyOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeGetAccessPointPolicyForObjectLambda = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessPointPolicyForObjectLambdaOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetAccessPointPolicyStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessPointPolicyStatusOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetAccessPointPolicyStatusForObjectLambda = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessPointPolicyStatusForObjectLambdaOperation(),
    ),
  );

/** Returns the access point scope for a directory bucket. */
export const makeGetAccessPointScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute3)(getAccessPointScopeOperation()),
  );

/** Gets an Amazon S3 on Outposts bucket. For more information, see Using Amazon S3 on Outposts in the Amazon S3 User Guide. */
export const makeGetBucket = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getBucketOperation()),
  );

/** This action gets an Amazon S3 on Outposts bucket's lifecycle configuration. To get an S3 bucket's lifecycle configuration, see GetBucketLifecycleConfiguration in the Amazon S3 API Reference. */
export const makeGetBucketLifecycleConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getBucketLifecycleConfigurationOperation(),
    ),
  );

/** This action gets a bucket policy for an Amazon S3 on Outposts bucket. To get a policy for an S3 bucket, see GetBucketPolicy in the Amazon S3 API Reference. */
export const makeGetBucketPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getBucketPolicyOperation()),
  );

/** This operation gets an Amazon S3 on Outposts bucket's replication configuration. To get an S3 bucket's replication configuration, see GetBucketReplication in the Amazon S3 API Reference. */
export const makeGetBucketReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getBucketReplicationOperation()),
  );

/** This action gets an Amazon S3 on Outposts bucket's tags. To get an S3 bucket tags, see GetBucketTagging in the Amazon S3 API Reference. */
export const makeGetBucketTagging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getBucketTaggingOperation()),
  );

/** This operation returns the versioning state for S3 on Outposts buckets only. To return the versioning state for an S3 bucket, see GetBucketVersioning in the Amazon S3 API Reference. */
export const makeGetBucketVersioning = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getBucketVersioningOperation()),
  );

/** Returns a temporary access credential from S3 Access Grants to the grantee or client application. The temporary credential is an Amazon Web Services STS token that grants them access to the S3 data. By default, S3 Access Grants searches for a matching grant in the instance of the Amazon Web Services account ID in the request. To also search instances shared with the caller through Amazon Web Services Resource Access Manager (RAM), set the InstanceScope parameter to ALL. */
export const makeGetDataAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getDataAccessOperation()),
  );

/** Returns the tags on an S3 Batch Operations job. */
export const makeGetJobTagging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getJobTaggingOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeGetMultiRegionAccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getMultiRegionAccessPointOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetMultiRegionAccessPointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getMultiRegionAccessPointPolicyOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetMultiRegionAccessPointPolicyStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getMultiRegionAccessPointPolicyStatusOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetMultiRegionAccessPointRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getMultiRegionAccessPointRoutesOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetPublicAccessBlock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getPublicAccessBlockOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeGetStorageLensConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getStorageLensConfigurationOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetStorageLensConfigurationTagging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getStorageLensConfigurationTaggingOperation(),
    ),
  );

/** Retrieves the Storage Lens group configuration details. */
export const makeGetStorageLensGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getStorageLensGroupOperation()),
  );

/** Returns the list of access grants in your S3 Access Grants instance. This call returns one page. Use listAccessGrantsPages to read subsequent pages. */
export const makeListAccessGrants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listAccessGrantsOperation()),
  );

/** Returns a list of S3 Access Grants instances. An S3 Access Grants instance serves as a logical grouping for your individual access grants. You can only have one S3 Access Grants instance per Region per account. This call returns one page. Use listAccessGrantsInstancesPages to read subsequent pages. */
export const makeListAccessGrantsInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listAccessGrantsInstancesOperation(),
    ),
  );

/** Returns a list of the locations registered in your S3 Access Grants instance. This call returns one page. Use listAccessGrantsLocationsPages to read subsequent pages. */
export const makeListAccessGrantsLocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listAccessGrantsLocationsOperation(),
    ),
  );

/** This operation is not supported by directory buckets. This call returns one page. Use listAccessPointsPages to read subsequent pages. */
export const makeListAccessPoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listAccessPointsOperation()),
  );

/** Returns a list of the access points that are owned by the Amazon Web Services account and that are associated with the specified directory bucket. This call returns one page. Use listAccessPointsForDirectoryBucketsPages to read subsequent pages. */
export const makeListAccessPointsForDirectoryBuckets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute3)(
      listAccessPointsForDirectoryBucketsOperation(),
    ),
  );

/** This operation is not supported by directory buckets. This call returns one page. Use listAccessPointsForObjectLambdaPages to read subsequent pages. */
export const makeListAccessPointsForObjectLambda = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listAccessPointsForObjectLambdaOperation(),
    ),
  );

/** Use this API to list the access grants that grant the caller access to Amazon S3 data through S3 Access Grants. The caller (grantee) can be an Identity and Access Management (IAM) identity or a corporate directory identity from IAM Identity Center or IAM federation. You must pass the Amazon Web Services account of the S3 data owner (grantor) in the request. By default, S3 Access Grants returns grants from the instance of the Amazon Web Services account ID in the request. To return grants from all instances shared with the caller's account through Amazon Web Services Resource Access Manager (RAM), set the InstanceScope parameter to ALL. You can, optionally, narrow the results by GrantScope, using a fragment of the data's S3 path, and S3 Access Grants will return only the grants with a path that contains the path fragment. You can also pass the AllowedByApplication filter in the request, which returns only the grants authorized for applications, whether the application is the caller's Identity Center application or any other application (ALL). For more information, see List the caller's access grants in the Amazon S3 User Guide. This call returns one page. Use listCallerAccessGrantsPages to read subsequent pages. */
export const makeListCallerAccessGrants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listCallerAccessGrantsOperation(),
    ),
  );

/** Lists current S3 Batch Operations jobs as well as the jobs that have ended within the last 90 days for the Amazon Web Services account making the request. For more information, see S3 Batch Operations in the Amazon S3 User Guide. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listJobsOperation()),
  );

/** This operation is not supported by directory buckets. This call returns one page. Use listMultiRegionAccessPointsPages to read subsequent pages. */
export const makeListMultiRegionAccessPoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listMultiRegionAccessPointsOperation(),
    ),
  );

/** This operation is not supported by directory buckets. This call returns one page. Use listRegionalBucketsPages to read subsequent pages. */
export const makeListRegionalBuckets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listRegionalBucketsOperation()),
  );

/** This operation is not supported by directory buckets. This call returns one page. Use listStorageLensConfigurationsPages to read subsequent pages. */
export const makeListStorageLensConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listStorageLensConfigurationsOperation(),
    ),
  );

/** Lists all the Storage Lens groups in the specified home Region. This call returns one page. Use listStorageLensGroupsPages to read subsequent pages. */
export const makeListStorageLensGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listStorageLensGroupsOperation()),
  );

/** This operation allows you to list all of the tags for a specified resource. Each tag is a label consisting of a key and value. Tags can help you organize, track costs for, and control access to resources. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listTagsForResourceOperation()),
  );

/** Updates the resource policy of the S3 Access Grants instance. */
export const makePutAccessGrantsInstanceResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putAccessGrantsInstanceResourcePolicyOperation(),
    ),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makePutAccessPointConfigurationForObjectLambda = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putAccessPointConfigurationForObjectLambdaOperation(),
    ),
  );

/** Associates an access policy with the specified access point. Each access point can have only one policy, so a request made to this API replaces any existing policy associated with the specified access point. Success means AWS accepted the request. */
export const makePutAccessPointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putAccessPointPolicyOperation()),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makePutAccessPointPolicyForObjectLambda = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putAccessPointPolicyForObjectLambdaOperation(),
    ),
  );

/** Creates or replaces the access point scope for a directory bucket. You can use the access point scope to restrict access to specific prefixes, API operations, or a combination of both. Success means AWS accepted the request. */
export const makePutAccessPointScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute3)(putAccessPointScopeOperation()),
  );

/** This action puts a lifecycle configuration to an Amazon S3 on Outposts bucket. To put a lifecycle configuration to an S3 bucket, see PutBucketLifecycleConfiguration in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makePutBucketLifecycleConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putBucketLifecycleConfigurationOperation(),
    ),
  );

/** This action puts a bucket policy to an Amazon S3 on Outposts bucket. To put a policy on an S3 bucket, see PutBucketPolicy in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makePutBucketPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putBucketPolicyOperation()),
  );

/** This action creates an Amazon S3 on Outposts bucket's replication configuration. To create an S3 bucket's replication configuration, see PutBucketReplication in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makePutBucketReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putBucketReplicationOperation()),
  );

/** This action puts tags on an Amazon S3 on Outposts bucket. To put tags on an S3 bucket, see PutBucketTagging in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makePutBucketTagging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putBucketTaggingOperation()),
  );

/** This operation sets the versioning state for S3 on Outposts buckets only. To set the versioning state for an S3 bucket, see PutBucketVersioning in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makePutBucketVersioning = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putBucketVersioningOperation()),
  );

/** Sets the supplied tag-set on an S3 Batch Operations job. */
export const makePutJobTagging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putJobTaggingOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makePutMultiRegionAccessPointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putMultiRegionAccessPointPolicyOperation(),
    ),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makePutPublicAccessBlock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putPublicAccessBlockOperation()),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makePutStorageLensConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putStorageLensConfigurationOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makePutStorageLensConfigurationTagging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putStorageLensConfigurationTaggingOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeSubmitMultiRegionAccessPointRoutes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      submitMultiRegionAccessPointRoutesOperation(),
    ),
  );

/** Creates a new user-defined tag or updates an existing tag. Each tag is a label consisting of a key and value that is applied to your resource. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 Amazon Web Services resource tags for each S3 resource. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(tagResourceOperation()),
  );

/** This operation removes the specified user-defined tags from an S3 resource. You can pass one or more tag keys. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(untagResourceOperation()),
  );

/** Updates the IAM role of a registered location in your S3 Access Grants instance. */
export const makeUpdateAccessGrantsLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      updateAccessGrantsLocationOperation(),
    ),
  );

/** Updates an existing S3 Batch Operations job's priority. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
export const makeUpdateJobPriority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(updateJobPriorityOperation()),
  );

/** Updates the status for the specified job. Use this operation to confirm that you want to run a job or to cancel an existing job. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
export const makeUpdateJobStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(updateJobStatusOperation()),
  );

/** Updates the existing Storage Lens group. Success means AWS accepted the request. */
export const makeUpdateStorageLensGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      updateStorageLensGroupOperation(),
    ),
  );

/** The makeS3ControlClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3ControlClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(s3ControlService);
  const bindOperationPages = aws.bindOperationPages(s3ControlService);
  const listAccessGrantsOperationDefinition = listAccessGrantsOperation();
  const listAccessGrantsInstancesOperationDefinition =
    listAccessGrantsInstancesOperation();
  const listAccessGrantsLocationsOperationDefinition =
    listAccessGrantsLocationsOperation();
  const listAccessPointsOperationDefinition = listAccessPointsOperation();
  const listAccessPointsForDirectoryBucketsOperationDefinition =
    listAccessPointsForDirectoryBucketsOperation();
  const listAccessPointsForObjectLambdaOperationDefinition =
    listAccessPointsForObjectLambdaOperation();
  const listCallerAccessGrantsOperationDefinition =
    listCallerAccessGrantsOperation();
  const listJobsOperationDefinition = listJobsOperation();
  const listMultiRegionAccessPointsOperationDefinition =
    listMultiRegionAccessPointsOperation();
  const listRegionalBucketsOperationDefinition = listRegionalBucketsOperation();
  const listStorageLensConfigurationsOperationDefinition =
    listStorageLensConfigurationsOperation();
  const listStorageLensGroupsOperationDefinition =
    listStorageLensGroupsOperation();
  return {
    /** Associate your S3 Access Grants instance with an Amazon Web Services IAM Identity Center instance. IAM Identity Center instances, including new ones, use the legacy experience until you turn on the simplified experience for trusted identity propagation. You need this association only if your instance uses the legacy experience. If your instance uses the simplified experience, or if your users sign in through IAM federation, you don't need an association. Success means AWS accepted the request. */
    associateAccessGrantsIdentityCenter: bindOperation(
      associateAccessGrantsIdentityCenterOperation(),
    ),
    /** Creates an access grant that gives a grantee access to your S3 data. The grantee can be an IAM user or role, a directory user or group, or an attribute. Before you can create a grant, you must have an S3 Access Grants instance in the same Region as the S3 data. You can create an S3 Access Grants instance using the CreateAccessGrantsInstance. You must also have registered at least one S3 data location in your S3 Access Grants instance using CreateAccessGrantsLocation. */
    createAccessGrant: bindOperation(createAccessGrantOperation()),
    /** Creates an S3 Access Grants instance, which serves as a logical grouping for access grants. You can create one S3 Access Grants instance per Region per account. */
    createAccessGrantsInstance: bindOperation(
      createAccessGrantsInstanceOperation(),
    ),
    /** The S3 data location that you would like to register in your S3 Access Grants instance. Your S3 data must be in the same Region as your S3 Access Grants instance. The location can be one of the following: */
    createAccessGrantsLocation: bindOperation(
      createAccessGrantsLocationOperation(),
    ),
    /** Creates an access point and associates it to a specified bucket. For more information, see Managing access to shared datasets with access points or Managing access to shared datasets in directory buckets with access points in the Amazon S3 User Guide. */
    createAccessPoint: bindOperation(createAccessPointOperation()),
    /** This operation is not supported by directory buckets. */
    createAccessPointForObjectLambda: bindOperation(
      createAccessPointForObjectLambdaOperation(),
    ),
    /** This action creates an Amazon S3 on Outposts bucket. To create an S3 bucket, see Create Bucket in the Amazon S3 API Reference. */
    createBucket: bindOperation(createBucketOperation()),
    /** This operation creates an S3 Batch Operations job. */
    createJob: bindOperation(createJobOperation()),
    /** This operation is not supported by directory buckets. */
    createMultiRegionAccessPoint: bindOperation(
      createMultiRegionAccessPointOperation(),
    ),
    /** Creates a new S3 Storage Lens group and associates it with the specified Amazon Web Services account ID. An S3 Storage Lens group is a custom grouping of objects based on prefix, suffix, object tags, object size, object age, or a combination of these filters. For each Storage Lens group that you’ve created, you can also optionally add Amazon Web Services resource tags. For more information about S3 Storage Lens groups, see Working with S3 Storage Lens groups. Success means AWS accepted the request. */
    createStorageLensGroup: bindOperation(createStorageLensGroupOperation()),
    /** Deletes the access grant from the S3 Access Grants instance. You cannot undo an access grant deletion and the grantee will no longer have access to the S3 data. Success means AWS accepted the request. */
    deleteAccessGrant: bindOperation(deleteAccessGrantOperation()),
    /** Deletes your S3 Access Grants instance. You must first delete the access grants and locations before S3 Access Grants can delete the instance. See DeleteAccessGrant and DeleteAccessGrantsLocation. If you have associated an IAM Identity Center instance with your S3 Access Grants instance, you must first dissassociate the Identity Center instance from the S3 Access Grants instance before you can delete the S3 Access Grants instance. See AssociateAccessGrantsIdentityCenter and DissociateAccessGrantsIdentityCenter. Success means AWS accepted the request. */
    deleteAccessGrantsInstance: bindOperation(
      deleteAccessGrantsInstanceOperation(),
    ),
    /** Deletes the resource policy of the S3 Access Grants instance. The resource policy is used to manage cross-account access to your S3 Access Grants instance. By deleting the resource policy, you delete any cross-account permissions to your S3 Access Grants instance. Success means AWS accepted the request. */
    deleteAccessGrantsInstanceResourcePolicy: bindOperation(
      deleteAccessGrantsInstanceResourcePolicyOperation(),
    ),
    /** Deregisters a location from your S3 Access Grants instance. You can only delete a location registration from an S3 Access Grants instance if there are no grants associated with this location. See Delete a grant for information on how to delete grants. You need to have at least one registered location in your S3 Access Grants instance in order to create access grants. Success means AWS accepted the request. */
    deleteAccessGrantsLocation: bindOperation(
      deleteAccessGrantsLocationOperation(),
    ),
    /** Deletes the specified access point. Success means AWS accepted the request. */
    deleteAccessPoint: bindOperation(deleteAccessPointOperation()),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    deleteAccessPointForObjectLambda: bindOperation(
      deleteAccessPointForObjectLambdaOperation(),
    ),
    /** Deletes the access point policy for the specified access point. Success means AWS accepted the request. */
    deleteAccessPointPolicy: bindOperation(deleteAccessPointPolicyOperation()),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    deleteAccessPointPolicyForObjectLambda: bindOperation(
      deleteAccessPointPolicyForObjectLambdaOperation(),
    ),
    /** Deletes an existing access point scope for a directory bucket. Success means AWS accepted the request. */
    deleteAccessPointScope: bindOperation(deleteAccessPointScopeOperation()),
    /** This action deletes an Amazon S3 on Outposts bucket. To delete an S3 bucket, see DeleteBucket in the Amazon S3 API Reference. Success means AWS accepted the request. */
    deleteBucket: bindOperation(deleteBucketOperation()),
    /** This action deletes an Amazon S3 on Outposts bucket's lifecycle configuration. To delete an S3 bucket's lifecycle configuration, see DeleteBucketLifecycle in the Amazon S3 API Reference. Success means AWS accepted the request. */
    deleteBucketLifecycleConfiguration: bindOperation(
      deleteBucketLifecycleConfigurationOperation(),
    ),
    /** This action deletes an Amazon S3 on Outposts bucket policy. To delete an S3 bucket policy, see DeleteBucketPolicy in the Amazon S3 API Reference. Success means AWS accepted the request. */
    deleteBucketPolicy: bindOperation(deleteBucketPolicyOperation()),
    /** This operation deletes an Amazon S3 on Outposts bucket's replication configuration. To delete an S3 bucket's replication configuration, see DeleteBucketReplication in the Amazon S3 API Reference. Success means AWS accepted the request. */
    deleteBucketReplication: bindOperation(deleteBucketReplicationOperation()),
    /** This action deletes an Amazon S3 on Outposts bucket's tags. To delete an S3 bucket tags, see DeleteBucketTagging in the Amazon S3 API Reference. Success means AWS accepted the request. */
    deleteBucketTagging: bindOperation(deleteBucketTaggingOperation()),
    /** Removes the entire tag set from the specified S3 Batch Operations job. */
    deleteJobTagging: bindOperation(deleteJobTaggingOperation()),
    /** This operation is not supported by directory buckets. */
    deleteMultiRegionAccessPoint: bindOperation(
      deleteMultiRegionAccessPointOperation(),
    ),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    deletePublicAccessBlock: bindOperation(deletePublicAccessBlockOperation()),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    deleteStorageLensConfiguration: bindOperation(
      deleteStorageLensConfigurationOperation(),
    ),
    /** This operation is not supported by directory buckets. */
    deleteStorageLensConfigurationTagging: bindOperation(
      deleteStorageLensConfigurationTaggingOperation(),
    ),
    /** Deletes an existing S3 Storage Lens group. Success means AWS accepted the request. */
    deleteStorageLensGroup: bindOperation(deleteStorageLensGroupOperation()),
    /** Retrieves the configuration parameters and status for a Batch Operations job. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
    describeJob: bindOperation(describeJobOperation()),
    /** This operation is not supported by directory buckets. */
    describeMultiRegionAccessPointOperation: bindOperation(
      describeMultiRegionAccessPointOperationOperation(),
    ),
    /** Dissociates the Amazon Web Services IAM Identity Center instance from the S3 Access Grants instance. Success means AWS accepted the request. */
    dissociateAccessGrantsIdentityCenter: bindOperation(
      dissociateAccessGrantsIdentityCenterOperation(),
    ),
    /** Get the details of an access grant from your S3 Access Grants instance. */
    getAccessGrant: bindOperation(getAccessGrantOperation()),
    /** Retrieves the S3 Access Grants instance for a Region in your account. */
    getAccessGrantsInstance: bindOperation(getAccessGrantsInstanceOperation()),
    /** Retrieve the S3 Access Grants instance that contains a particular prefix. */
    getAccessGrantsInstanceForPrefix: bindOperation(
      getAccessGrantsInstanceForPrefixOperation(),
    ),
    /** Returns the resource policy of the S3 Access Grants instance. */
    getAccessGrantsInstanceResourcePolicy: bindOperation(
      getAccessGrantsInstanceResourcePolicyOperation(),
    ),
    /** Retrieves the details of a particular location registered in your S3 Access Grants instance. */
    getAccessGrantsLocation: bindOperation(getAccessGrantsLocationOperation()),
    /** Returns configuration information about the specified access point. */
    getAccessPoint: bindOperation(getAccessPointOperation()),
    /** This operation is not supported by directory buckets. */
    getAccessPointConfigurationForObjectLambda: bindOperation(
      getAccessPointConfigurationForObjectLambdaOperation(),
    ),
    /** This operation is not supported by directory buckets. */
    getAccessPointForObjectLambda: bindOperation(
      getAccessPointForObjectLambdaOperation(),
    ),
    /** Returns the access point policy associated with the specified access point. */
    getAccessPointPolicy: bindOperation(getAccessPointPolicyOperation()),
    /** This operation is not supported by directory buckets. */
    getAccessPointPolicyForObjectLambda: bindOperation(
      getAccessPointPolicyForObjectLambdaOperation(),
    ),
    /** This operation is not supported by directory buckets. */
    getAccessPointPolicyStatus: bindOperation(
      getAccessPointPolicyStatusOperation(),
    ),
    /** This operation is not supported by directory buckets. */
    getAccessPointPolicyStatusForObjectLambda: bindOperation(
      getAccessPointPolicyStatusForObjectLambdaOperation(),
    ),
    /** Returns the access point scope for a directory bucket. */
    getAccessPointScope: bindOperation(getAccessPointScopeOperation()),
    /** Gets an Amazon S3 on Outposts bucket. For more information, see Using Amazon S3 on Outposts in the Amazon S3 User Guide. */
    getBucket: bindOperation(getBucketOperation()),
    /** This action gets an Amazon S3 on Outposts bucket's lifecycle configuration. To get an S3 bucket's lifecycle configuration, see GetBucketLifecycleConfiguration in the Amazon S3 API Reference. */
    getBucketLifecycleConfiguration: bindOperation(
      getBucketLifecycleConfigurationOperation(),
    ),
    /** This action gets a bucket policy for an Amazon S3 on Outposts bucket. To get a policy for an S3 bucket, see GetBucketPolicy in the Amazon S3 API Reference. */
    getBucketPolicy: bindOperation(getBucketPolicyOperation()),
    /** This operation gets an Amazon S3 on Outposts bucket's replication configuration. To get an S3 bucket's replication configuration, see GetBucketReplication in the Amazon S3 API Reference. */
    getBucketReplication: bindOperation(getBucketReplicationOperation()),
    /** This action gets an Amazon S3 on Outposts bucket's tags. To get an S3 bucket tags, see GetBucketTagging in the Amazon S3 API Reference. */
    getBucketTagging: bindOperation(getBucketTaggingOperation()),
    /** This operation returns the versioning state for S3 on Outposts buckets only. To return the versioning state for an S3 bucket, see GetBucketVersioning in the Amazon S3 API Reference. */
    getBucketVersioning: bindOperation(getBucketVersioningOperation()),
    /** Returns a temporary access credential from S3 Access Grants to the grantee or client application. The temporary credential is an Amazon Web Services STS token that grants them access to the S3 data. By default, S3 Access Grants searches for a matching grant in the instance of the Amazon Web Services account ID in the request. To also search instances shared with the caller through Amazon Web Services Resource Access Manager (RAM), set the InstanceScope parameter to ALL. */
    getDataAccess: bindOperation(getDataAccessOperation()),
    /** Returns the tags on an S3 Batch Operations job. */
    getJobTagging: bindOperation(getJobTaggingOperation()),
    /** This operation is not supported by directory buckets. */
    getMultiRegionAccessPoint: bindOperation(
      getMultiRegionAccessPointOperation(),
    ),
    /** This operation is not supported by directory buckets. */
    getMultiRegionAccessPointPolicy: bindOperation(
      getMultiRegionAccessPointPolicyOperation(),
    ),
    /** This operation is not supported by directory buckets. */
    getMultiRegionAccessPointPolicyStatus: bindOperation(
      getMultiRegionAccessPointPolicyStatusOperation(),
    ),
    /** This operation is not supported by directory buckets. */
    getMultiRegionAccessPointRoutes: bindOperation(
      getMultiRegionAccessPointRoutesOperation(),
    ),
    /** This operation is not supported by directory buckets. */
    getPublicAccessBlock: bindOperation(getPublicAccessBlockOperation()),
    /** This operation is not supported by directory buckets. */
    getStorageLensConfiguration: bindOperation(
      getStorageLensConfigurationOperation(),
    ),
    /** This operation is not supported by directory buckets. */
    getStorageLensConfigurationTagging: bindOperation(
      getStorageLensConfigurationTaggingOperation(),
    ),
    /** Retrieves the Storage Lens group configuration details. */
    getStorageLensGroup: bindOperation(getStorageLensGroupOperation()),
    /** Returns the list of access grants in your S3 Access Grants instance. This call returns one page. Use listAccessGrantsPages to read subsequent pages. */
    listAccessGrants: bindOperation(listAccessGrantsOperationDefinition),
    /** Returns a list of S3 Access Grants instances. An S3 Access Grants instance serves as a logical grouping for your individual access grants. You can only have one S3 Access Grants instance per Region per account. This call returns one page. Use listAccessGrantsInstancesPages to read subsequent pages. */
    listAccessGrantsInstances: bindOperation(
      listAccessGrantsInstancesOperationDefinition,
    ),
    /** Returns a list of the locations registered in your S3 Access Grants instance. This call returns one page. Use listAccessGrantsLocationsPages to read subsequent pages. */
    listAccessGrantsLocations: bindOperation(
      listAccessGrantsLocationsOperationDefinition,
    ),
    /** This operation is not supported by directory buckets. This call returns one page. Use listAccessPointsPages to read subsequent pages. */
    listAccessPoints: bindOperation(listAccessPointsOperationDefinition),
    /** Returns a list of the access points that are owned by the Amazon Web Services account and that are associated with the specified directory bucket. This call returns one page. Use listAccessPointsForDirectoryBucketsPages to read subsequent pages. */
    listAccessPointsForDirectoryBuckets: bindOperation(
      listAccessPointsForDirectoryBucketsOperationDefinition,
    ),
    /** This operation is not supported by directory buckets. This call returns one page. Use listAccessPointsForObjectLambdaPages to read subsequent pages. */
    listAccessPointsForObjectLambda: bindOperation(
      listAccessPointsForObjectLambdaOperationDefinition,
    ),
    /** Use this API to list the access grants that grant the caller access to Amazon S3 data through S3 Access Grants. The caller (grantee) can be an Identity and Access Management (IAM) identity or a corporate directory identity from IAM Identity Center or IAM federation. You must pass the Amazon Web Services account of the S3 data owner (grantor) in the request. By default, S3 Access Grants returns grants from the instance of the Amazon Web Services account ID in the request. To return grants from all instances shared with the caller's account through Amazon Web Services Resource Access Manager (RAM), set the InstanceScope parameter to ALL. You can, optionally, narrow the results by GrantScope, using a fragment of the data's S3 path, and S3 Access Grants will return only the grants with a path that contains the path fragment. You can also pass the AllowedByApplication filter in the request, which returns only the grants authorized for applications, whether the application is the caller's Identity Center application or any other application (ALL). For more information, see List the caller's access grants in the Amazon S3 User Guide. This call returns one page. Use listCallerAccessGrantsPages to read subsequent pages. */
    listCallerAccessGrants: bindOperation(
      listCallerAccessGrantsOperationDefinition,
    ),
    /** Lists current S3 Batch Operations jobs as well as the jobs that have ended within the last 90 days for the Amazon Web Services account making the request. For more information, see S3 Batch Operations in the Amazon S3 User Guide. This call returns one page. Use listJobsPages to read subsequent pages. */
    listJobs: bindOperation(listJobsOperationDefinition),
    /** This operation is not supported by directory buckets. This call returns one page. Use listMultiRegionAccessPointsPages to read subsequent pages. */
    listMultiRegionAccessPoints: bindOperation(
      listMultiRegionAccessPointsOperationDefinition,
    ),
    /** This operation is not supported by directory buckets. This call returns one page. Use listRegionalBucketsPages to read subsequent pages. */
    listRegionalBuckets: bindOperation(listRegionalBucketsOperationDefinition),
    /** This operation is not supported by directory buckets. This call returns one page. Use listStorageLensConfigurationsPages to read subsequent pages. */
    listStorageLensConfigurations: bindOperation(
      listStorageLensConfigurationsOperationDefinition,
    ),
    /** Lists all the Storage Lens groups in the specified home Region. This call returns one page. Use listStorageLensGroupsPages to read subsequent pages. */
    listStorageLensGroups: bindOperation(
      listStorageLensGroupsOperationDefinition,
    ),
    /** This operation allows you to list all of the tags for a specified resource. Each tag is a label consisting of a key and value. Tags can help you organize, track costs for, and control access to resources. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Updates the resource policy of the S3 Access Grants instance. */
    putAccessGrantsInstanceResourcePolicy: bindOperation(
      putAccessGrantsInstanceResourcePolicyOperation(),
    ),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    putAccessPointConfigurationForObjectLambda: bindOperation(
      putAccessPointConfigurationForObjectLambdaOperation(),
    ),
    /** Associates an access policy with the specified access point. Each access point can have only one policy, so a request made to this API replaces any existing policy associated with the specified access point. Success means AWS accepted the request. */
    putAccessPointPolicy: bindOperation(putAccessPointPolicyOperation()),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    putAccessPointPolicyForObjectLambda: bindOperation(
      putAccessPointPolicyForObjectLambdaOperation(),
    ),
    /** Creates or replaces the access point scope for a directory bucket. You can use the access point scope to restrict access to specific prefixes, API operations, or a combination of both. Success means AWS accepted the request. */
    putAccessPointScope: bindOperation(putAccessPointScopeOperation()),
    /** This action puts a lifecycle configuration to an Amazon S3 on Outposts bucket. To put a lifecycle configuration to an S3 bucket, see PutBucketLifecycleConfiguration in the Amazon S3 API Reference. Success means AWS accepted the request. */
    putBucketLifecycleConfiguration: bindOperation(
      putBucketLifecycleConfigurationOperation(),
    ),
    /** This action puts a bucket policy to an Amazon S3 on Outposts bucket. To put a policy on an S3 bucket, see PutBucketPolicy in the Amazon S3 API Reference. Success means AWS accepted the request. */
    putBucketPolicy: bindOperation(putBucketPolicyOperation()),
    /** This action creates an Amazon S3 on Outposts bucket's replication configuration. To create an S3 bucket's replication configuration, see PutBucketReplication in the Amazon S3 API Reference. Success means AWS accepted the request. */
    putBucketReplication: bindOperation(putBucketReplicationOperation()),
    /** This action puts tags on an Amazon S3 on Outposts bucket. To put tags on an S3 bucket, see PutBucketTagging in the Amazon S3 API Reference. Success means AWS accepted the request. */
    putBucketTagging: bindOperation(putBucketTaggingOperation()),
    /** This operation sets the versioning state for S3 on Outposts buckets only. To set the versioning state for an S3 bucket, see PutBucketVersioning in the Amazon S3 API Reference. Success means AWS accepted the request. */
    putBucketVersioning: bindOperation(putBucketVersioningOperation()),
    /** Sets the supplied tag-set on an S3 Batch Operations job. */
    putJobTagging: bindOperation(putJobTaggingOperation()),
    /** This operation is not supported by directory buckets. */
    putMultiRegionAccessPointPolicy: bindOperation(
      putMultiRegionAccessPointPolicyOperation(),
    ),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    putPublicAccessBlock: bindOperation(putPublicAccessBlockOperation()),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    putStorageLensConfiguration: bindOperation(
      putStorageLensConfigurationOperation(),
    ),
    /** This operation is not supported by directory buckets. */
    putStorageLensConfigurationTagging: bindOperation(
      putStorageLensConfigurationTaggingOperation(),
    ),
    /** This operation is not supported by directory buckets. */
    submitMultiRegionAccessPointRoutes: bindOperation(
      submitMultiRegionAccessPointRoutesOperation(),
    ),
    /** Creates a new user-defined tag or updates an existing tag. Each tag is a label consisting of a key and value that is applied to your resource. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 Amazon Web Services resource tags for each S3 resource. */
    tagResource: bindOperation(tagResourceOperation()),
    /** This operation removes the specified user-defined tags from an S3 resource. You can pass one or more tag keys. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the IAM role of a registered location in your S3 Access Grants instance. */
    updateAccessGrantsLocation: bindOperation(
      updateAccessGrantsLocationOperation(),
    ),
    /** Updates an existing S3 Batch Operations job's priority. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
    updateJobPriority: bindOperation(updateJobPriorityOperation()),
    /** Updates the status for the specified job. Use this operation to confirm that you want to run a job or to cancel an existing job. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
    updateJobStatus: bindOperation(updateJobStatusOperation()),
    /** Updates the existing Storage Lens group. Success means AWS accepted the request. */
    updateStorageLensGroup: bindOperation(updateStorageLensGroupOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessGrantsPages: bindOperationPages(
      listAccessGrantsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessGrantsInstancesPages: bindOperationPages(
      listAccessGrantsInstancesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessGrantsLocationsPages: bindOperationPages(
      listAccessGrantsLocationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessPointsPages: bindOperationPages(
      listAccessPointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessPointsForDirectoryBucketsPages: bindOperationPages(
      listAccessPointsForDirectoryBucketsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessPointsForObjectLambdaPages: bindOperationPages(
      listAccessPointsForObjectLambdaOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCallerAccessGrantsPages: bindOperationPages(
      listCallerAccessGrantsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobsPages: bindOperationPages(listJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMultiRegionAccessPointsPages: bindOperationPages(
      listMultiRegionAccessPointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRegionalBucketsPages: bindOperationPages(
      listRegionalBucketsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStorageLensConfigurationsPages: bindOperationPages(
      listStorageLensConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStorageLensGroupsPages: bindOperationPages(
      listStorageLensGroupsOperationDefinition,
    ),
  };
});
